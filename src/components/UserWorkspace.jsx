import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/UserWorkspace.css';

const UserWorkspace = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [uploadedResumes, setUploadedResumes] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [screeningResult, setScreeningResult] = useState(null);
  const [matchingJobs, setMatchingJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [userApplications, setUserApplications] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get current user info from localStorage
    const user = localStorage.getItem('currentUser');
    if (user) {
      const parsed = JSON.parse(user);
      setCurrentUser(parsed);
      fetchUserResumes(parsed.email);
      fetchScreeningResults(parsed.email);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchUserResumes = async (email) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes?uploadedBy=${email}`);
      if (response.ok) {
        const resumes = await response.json();
        setUploadedResumes(resumes);
      }
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  // 🔍 Helper: run ATS analysis for a specific resume ID
  const analyzeResumeById = async (resumeId) => {
    if (!resumeId) return;
    setAnalyzing(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes/${resumeId}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription: '' // later you can pass real JD here
        })
      });

      if (response.ok) {
        // Backend finishes analysis before sending response, so we can refresh immediately
        await fetchScreeningResults();
      } else {
        const err = await response.json().catch(() => ({}));
        alert(err.message || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile || !currentUser) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('email', currentUser.email);

    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes/upload`, {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const uploaded = await response.json(); // contains uploaded.id
        alert('Resume uploaded successfully!');
        setSelectedFile(null);
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = '';
        
        // Refresh user's resumes (for UI)
        fetchUserResumes(currentUser.email);

        // 🔍 Immediately run ATS analysis on the newly uploaded resume
        await analyzeResumeById(uploaded.id);

      } else {
        const errorData = await response.json().catch(() => ({}));
        alert(errorData.message || 'Upload failed. Please check if the backend server is running.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Cannot connect to server. Please ensure the backend is running on port 8080.');
    } finally {
      setUploading(false);
    }
  };

  const downloadResume = async (resumeId, fileName) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes/${resumeId}/download`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const removeResume = async (resumeId) => {
    if (!window.confirm('Are you sure you want to delete this resume? You can upload a new one after deletion.')) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes/${resumeId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Resume deleted successfully! You can now upload a new resume.');
        fetchUserResumes(currentUser.email);
        setScreeningResult(null); // Clear screening results
      } else {
        alert('Failed to delete resume.');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete resume.');
    }
  };

  const showSection = (id) => {
    setActiveSection(id);
    if (id === 'jobMatches' && currentUser) {
      setMatchingJobs([]);
      setTimeout(() => {
        fetchMatchingJobs();
        fetchAppliedJobIds();
      }, 100);
    } else if (id === 'history' && currentUser) {
      fetchUserApplications();
    } else if (id === 'results' && currentUser) {
      fetchUserApplications();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchMatchingJobs = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs/matches/${currentUser.email}?t=${Date.now()}`, {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      if (response.ok) {
        const jobs = await response.json();
        console.log('Fetched jobs:', jobs.length, jobs);
        setMatchingJobs(jobs);
      }
    } catch (error) {
      console.error('Error fetching matching jobs:', error);
    }
  };

  const fetchAppliedJobIds = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/applications/applied-jobs/${currentUser.email}`);
      if (response.ok) {
        const jobIds = await response.json();
        setAppliedJobIds(jobIds);
      }
    } catch (error) {
      console.error('Error fetching applied jobs:', error);
    }
  };

  const fetchUserApplications = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/applications/user/${currentUser.email}`);
      if (response.ok) {
        const applications = await response.json();
        // Fetch job details for each application
        const applicationsWithJobs = await Promise.all(
          applications.map(async (app) => {
            try {
              const jobResponse = await fetch(`${API_BASE_URL}/api/jobs/${app.jobId}`);
              const job = jobResponse.ok ? await jobResponse.json() : { title: 'Job not found', description: '' };
              return { ...app, job };
            } catch {
              return { ...app, job: { title: 'Job not found', description: '' } };
            }
          })
        );
        setUserApplications(applicationsWithJobs);
      }
    } catch (error) {
      console.error('Error fetching user applications:', error);
    }
  };

  const applyForJob = async (jobId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/applications/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: currentUser.email,
          jobId: jobId
        })
      });
      
      const result = await response.json();
      if (response.ok) {
        alert(result.message);
        setAppliedJobIds([...appliedJobIds, jobId]);
      } else {
        console.error('Application failed:', result);
        alert(result.message || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Application error:', error);
      alert('Failed to submit application.');
    }
  };

  const fetchScreeningResults = async (email = currentUser?.email) => {
    if (!email) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/screening/latest/${email}`);
      if (response.ok) {
        const result = await response.json();
        setScreeningResult(result);
      }
    } catch (error) {
      console.error('Error fetching screening results:', error);
    }
  };

  const deleteApplication = async (applicationId) => {
    if (!window.confirm('Are you sure you want to delete this application?')) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/applications/${applicationId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Application deleted successfully!');
        fetchUserApplications();
        fetchAppliedJobIds();
      } else {
        alert('Failed to delete application.');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete application.');
    }
  };



  const analyzeResume = async () => {
    if (!currentUser || uploadedResumes.length === 0) return;
    const resume = uploadedResumes[uploadedResumes.length - 1];
    await analyzeResumeById(resume.id);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="user-workspace-body">
      {/* User Info */}
      <div className="user-info">
        <span className="username">{currentUser?.name || currentUser?.email || 'User'}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Home / Dashboard */}
      <section id="home" className={activeSection === 'home' ? 'active' : ''}>
        <div className="container text-center">
          <h1 className="mb-5">AI Resume Screening</h1>
          <p className="mb-4">Select an option below:</p>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('upload')}>
                📂<br />Upload Resume
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('results')}>
                📊<br />View Results
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('improve')}>
                📊<br />Resume Analysis
              </div>
            </div>


            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('jobMatches')}>
                ✅<br />Job Matches
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('history')}>
                🕒<br />View Applied Jobs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upload Resume Section */}
      <section id="upload" className={activeSection === 'upload' ? 'active' : ''}>
        <div className="container">
          <h2>Upload Resume</h2>
          
          {uploadedResumes.length === 0 ? (
            <div className="card">
              <form onSubmit={handleFileUpload}>
                <div className="form-group">
                  <label>Select Resume File</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    accept=".pdf,.doc,.docx" 
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-success" disabled={!selectedFile || uploading}>
                  {uploading ? 'Uploading...' : 'Submit'}
                </button>
              </form>
            </div>
          ) : (
            <div className="card">
              <div className="alert alert-info">
                <strong>Resume Limit:</strong> You can only upload one resume. To upload a new resume, please delete your current resume first.
              </div>
              <h4>Your Resume</h4>
              <div className="list-group">
                {uploadedResumes.map(resume => (
                  <div key={resume.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{resume.fileName}</strong>
                      <small className="text-muted d-block">
                        Uploaded: {new Date(resume.uploadedAt).toLocaleDateString()}
                      </small>
                    </div>
                    <div>
                      <button 
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => downloadResume(resume.id, resume.fileName)}
                      >
                        Download
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => removeResume(resume.id)}
                      >
                        Delete & Upload New
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>

      {/* View Results Section - Job Application Results Only */}
      <section id="results" className={activeSection === 'results' ? 'active' : ''}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="mb-3">📊 Job Application Results</h2>
            <p className="text-muted">View the status of your job applications</p>
          </div>
          
          {userApplications.length === 0 ? (
            <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="card text-center p-5 shadow-sm">
                  <div className="mb-4">
                    <i className="fas fa-clipboard-list" style={{fontSize: '4rem', color: '#6c757d'}}></i>
                  </div>
                  <h4 className="text-muted mb-3">No Applications Submitted</h4>
                  <p className="text-muted mb-4">
                    You haven't applied to any jobs yet. Start exploring available positions and submit your applications.
                  </p>
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => showSection('jobMatches')}
                  >
                    🔍 Explore Jobs
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="row">
              {userApplications.map(application => {
                const isSelected = screeningResult && screeningResult.score >= 80;
                return (
                  <div key={application.id} className="col-lg-6 mb-4">
                    <div className="card h-100 shadow-sm border-0 rounded-3">
                      <div className="card-header bg-white border-0 py-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h5 className="card-title mb-1 fw-semibold">{application.job.title}</h5>
                            <small className="text-muted">{application.job.company || 'Company not specified'}</small>
                          </div>
                          <span className={`badge rounded-pill px-3 py-2 ${
                            isSelected ? 'bg-success text-white' : 'bg-danger text-white'
                          }`} style={{fontSize: '0.75rem'}}>
                            {isSelected ? '✅ Selected' : '❌ Rejected'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="card-body p-4">
                        <div className="mb-3">
                          <small className="text-muted d-flex align-items-center">
                            <i className="fas fa-calendar-alt me-2"></i>
                            Applied on {new Date(application.appliedAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long', 
                              day: 'numeric'
                            })}
                          </small>
                        </div>
                        
                        {isSelected ? (
                          <div className="alert border-0 rounded-3" style={{backgroundColor: '#E8F5E8', color: '#2D5A2D'}}>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-trophy me-2" style={{color: '#28a745'}}></i>
                              <h6 className="mb-0 fw-semibold">Congratulations!</h6>
                            </div>
                            <p className="mb-2 small">
                              Your application has been <strong>selected</strong> for further review.
                            </p>
                            <p className="mb-0 small">
                              <i className="fas fa-info-circle me-1"></i>
                              Our HR team will contact you soon with next steps.
                            </p>
                          </div>
                        ) : (
                          <div className="alert border-0 rounded-3" style={{backgroundColor: '#FCE8E6', color: '#5A2D2D'}}>
                            <div className="d-flex align-items-center mb-2">
                              <i className="fas fa-exclamation-triangle me-2" style={{color: '#dc3545'}}></i>
                              <h6 className="mb-0 fw-semibold">Application Not Selected</h6>
                            </div>
                            <p className="mb-2 small">
                              <strong>Reason:</strong> Your resume score of <strong>{screeningResult?.score || 0}/100</strong> did not meet our minimum requirement of <strong>80 points</strong>.
                            </p>
                            <p className="mb-0 small">
                              <i className="fas fa-lightbulb me-1"></i>
                              <strong>Recommendation:</strong> Improve your resume using our analysis tool and consider reapplying.
                            </p>
                          </div>
                        )}
                        
                        {!isSelected && (
                          <div className="mt-3 d-grid gap-2 d-md-flex">
                            <button 
                              className="btn btn-outline-primary btn-sm flex-fill"
                              onClick={() => showSection('improve')}
                            >
                              <i className="fas fa-chart-line me-1"></i>
                              Improve Resume
                            </button>
                            <button 
                              className="btn btn-primary btn-sm flex-fill"
                              onClick={() => showSection('jobMatches')}
                            >
                              <i className="fas fa-search me-1"></i>
                              Find Similar Jobs
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          <div className="text-center mt-5">
            <button className="btn btn-secondary px-4 py-2" onClick={() => showSection('home')}>
              <i className="fas fa-arrow-left me-2"></i>Back to Home
            </button>
          </div>
        </div>
      </section>

      {/* Resume Analysis Section */}
      <section id="improve" className={activeSection === 'improve' ? 'active improve-section' : ''}>
        <div className="container text-center">
          <h2 className="mb-4 font-weight-bold">📊 Resume Analysis</h2>
          
          {analyzing ? (
            <div className="text-center">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <h4 className="text-primary">🔍 Analyzing Resume...</h4>
              <p className="text-muted">Please wait while we analyze your resume content</p>
            </div>
          ) : screeningResult && uploadedResumes.length > 0 ? (
            <div className="row">
              <div className="col-md-12">
                <div className="mb-3">
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => analyzeResume()}
                  >
                    🔍 Re-analyze Resume
                  </button>
                </div>
                <div className="card shadow-lg border-0 rounded-lg p-4 mb-4">
                  <h4 className="text-primary mb-3">📊 Resume Analysis Results</h4>
                  {screeningResult.createdAt && (
                    <small className="text-muted">
                      Analysis Date: {new Date(screeningResult.createdAt).toLocaleString()}
                    </small>
                  )}
                  
                  <div className="row text-left mt-3">
                    <div className="col-md-6 mb-3">
                      <div className="card bg-light p-3">
                        <h5 className="text-success">Resume Score: {screeningResult.score}/100</h5>
                        <div className="progress">
                          <div className="progress-bar bg-success" style={{width: `${screeningResult.score}%`}}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card bg-light p-3">
                        <h6 className="text-success">✅ Strengths</h6>
                        <p className="small" style={{ whiteSpace: 'pre-line' }}>
                          {screeningResult.strengths}
                        </p>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card bg-light p-3">
                        <h6 className="text-warning">⚠️ Areas to Improve</h6>
                        <p className="small" style={{ whiteSpace: 'pre-line' }}>
                          {screeningResult.weakPoints}
                        </p>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card bg-light p-3">
                        <h6 className="text-info">💡 Suggestions</h6>
                        <p className="small" style={{ whiteSpace: 'pre-line' }}>
                          {screeningResult.suggestions}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {screeningResult.improvedResumeUrl && (
                    <div className="mt-3">
                      <button className="btn btn-success">
                        📥 Download Improved Resume
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : uploadedResumes.length > 0 ? (
            <div className="text-center">
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => analyzeResume()}
                disabled={analyzing}
              >
                {analyzing ? 'Analyzing...' : '🔍 Analyze Resume'}
              </button>
              <p className="mt-3 text-muted">Click to analyze your uploaded resume</p>
            </div>
          ) : (
            <div className="row align-items-center">
              <div className="col-md-5 mb-4">
                <img 
                  src="https://imageio.forbes.com/specials-images/imageserve/5d76defaaea4d30008f088ad/0x0.jpg?format=jpg&width=1200" 
                  alt="Improve Resume" 
                  className="img-fluid rounded shadow-lg"
                />
              </div>
              <div className="col-md-7">
                <div className="card shadow-lg border-0 rounded-lg p-4">
                  <p className="text-muted mb-3">Upload a resume to analyze and improve it.</p>
                  <ul className="list-unstyled text-left">
                    <li className="mb-3">✅ <strong>Start with a Strong Summary:</strong> Write a 3–4 line professional summary that highlights your experience, key skills, and career goals.</li>
                    <li className="mb-3">✅ <strong>Add Measurable Results:</strong> Instead of "Worked on a project," say "Led a project that improved system performance by 30%."</li>
                    <li className="mb-3">✅ <strong>Show Leadership & Teamwork:</strong> Include examples where you managed people, collaborated with teams, or resolved conflicts.</li>
                    <li className="mb-3">✅ <strong>Use Job-Specific Keywords:</strong> Tailor your resume with keywords from job descriptions to pass ATS (Applicant Tracking Systems).</li>
                    <li className="mb-3">✅ <strong>Keep it Concise:</strong> Stick to 1–2 pages. Recruiters spend only 6–7 seconds scanning a resume.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          <button className="btn btn-dark mt-4 px-4 py-2 rounded-pill" onClick={() => showSection('home')}>
            ⬅ Back to Home
          </button>
        </div>
      </section>





      {/* Job Matches Section */}
      <section id="jobMatches" className={activeSection === 'jobMatches' ? 'active' : ''}>
        <div className="container">
          <h2>Job Matches</h2>
          <div className="card">
            {matchingJobs.length === 0 ? (
              <p>No matching jobs found. Upload and analyze your resume first.</p>
            ) : (
              <div className="row">
                {matchingJobs.map(job => (
                  <div key={job.id} className="col-md-6 mb-4">
                    <div className="card h-100">
                      <div className="card-body">
                        <h5 className="card-title">{job.title}</h5>
                        <p className="text-muted small">Company: {job.company}</p>
                        <p className="card-text">{job.description}</p>
                        {job.matchedSkills && (
                          <p className="small text-info mb-2">
                            <strong>Matched Skills:</strong> {job.matchedSkills}
                          </p>
                        )}
                        <div className="d-flex justify-content-between align-items-center">
                          <span className={`badge ${
                            job.matchLevel === 'Highly Matched' ? 'bg-success' :
                            job.matchLevel === 'Good Match' ? 'bg-primary' : 'bg-info'
                          }`}>
                            {job.matchLevel}
                          </span>
                          <button 
                            className={`btn btn-sm ${
                              appliedJobIds.includes(job.id) && screeningResult && screeningResult.score >= 80 ? 'btn-success' : 'btn-primary'
                            }`}
                            onClick={() => applyForJob(job.id)}
                            disabled={appliedJobIds.includes(job.id) && screeningResult && screeningResult.score >= 80}
                          >
                            {appliedJobIds.includes(job.id) && screeningResult && screeningResult.score >= 80 ? 'Selected' : 
                             appliedJobIds.includes(job.id) && screeningResult && screeningResult.score < 80 ? 'Apply Again' : 'Apply'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>

      {/* View Applied Jobs Section */}
      <section id="history" className={activeSection === 'history' ? 'active' : ''}>
        <div className="container">
          <h2>View Applied Jobs</h2>
          <div className="card">
            {userApplications.length === 0 ? (
              <p>You haven't applied to any jobs yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Company</th>
                      <th>Applied Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userApplications.map(application => (
                      <tr key={application.id}>
                        <td><strong>{application.job.title}</strong></td>
                        <td>{application.job.company || 'Company not specified'}</td>
                        <td>{new Date(application.appliedAt).toLocaleDateString()}</td>
                        <td>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteApplication(application.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>
    </div>
  );
};

export default UserWorkspace;
