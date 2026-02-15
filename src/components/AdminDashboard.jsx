import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [allResumes, setAllResumes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [resumesPerPage] = useState(10);
  const [selectedResume, setSelectedResume] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [screeningResults, setScreeningResults] = useState([]);
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [interviewPeriod, setInterviewPeriod] = useState('AM');
  const [interviewMode, setInterviewMode] = useState('Online');
  const [selectedUserEmail, setSelectedUserEmail] = useState('');
  const [applicantEmails, setApplicantEmails] = useState([]);
  const [scheduledEmails, setScheduledEmails] = useState([]);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [analyzingId, setAnalyzingId] = useState(null); // 🔍 which resume admin is analyzing
  const [userApplications, setUserApplications] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    // Get current user info from localStorage
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const fetchAllResumes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/resumes`);
      if (response.ok) {
        const resumes = await response.json();
        setAllResumes(resumes);
      }
    } catch (error) {
      console.error('Error fetching resumes:', error);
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

  const showSection = (id) => {
    setActiveSection(id);
    if (id === 'viewResumes') {
      fetchAllResumes();
      fetchScreeningResults();
    } else if (id === 'manageJobs') {
      fetchJobs();
    } else if (id === 'screeningResults') {
      fetchScreeningResults().then((results) => {
        fetchAllApplications(results);
      });
      fetchApplicants();
      fetchScheduledInterviews();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchScreeningResults = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/screening/all`);
      if (response.ok) {
        const results = await response.json();
        setScreeningResults(results);
        return results;
      } else {
        console.error('Failed to fetch screening results:', response.status);
        setScreeningResults([]);
        return [];
      }
    } catch (error) {
      console.error('Error fetching screening results:', error);
      setScreeningResults([]);
      return [];
    }
  };

  const fetchApplicants = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/applications/applicants`);
      if (response.ok) {
        const emails = await response.json();
        setApplicantEmails(emails);
      }
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  const fetchScheduledInterviews = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/interviews/scheduled-users`);
      if (response.ok) {
        const emails = await response.json();
        setScheduledEmails(emails);
      }
    } catch (error) {
      console.error('Error fetching scheduled interviews:', error);
    }
  };

  const fetchAllApplications = async (results = screeningResults) => {
    try {
      // Get all applications by fetching each user's applications
      const allApplications = [];
      
      // First get all unique user emails from screening results
      const userEmails = [...new Set(results.map(result => result.userEmail))];
      
      for (const email of userEmails) {
        try {
          const response = await fetch(`${API_BASE_URL}/api/applications/user/${email}`);
          if (response.ok) {
            const userApps = await response.json();
            allApplications.push(...userApps);
          }
        } catch (error) {
          console.error(`Error fetching applications for ${email}:`, error);
        }
      }
      
      // Get job details for each application
      const applicationsWithJobs = await Promise.all(
        allApplications.map(async (app) => {
          try {
            const jobResponse = await fetch(`${API_BASE_URL}/api/jobs/${app.jobId}`);
            const job = jobResponse.ok ? await jobResponse.json() : { title: 'Job not found' };
            return { ...app, job };
          } catch {
            return { ...app, job: { title: 'Job not found' } };
          }
        })
      );
      
      setUserApplications(applicationsWithJobs);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const scheduleInterview = async (e) => {
    e.preventDefault();
    if (!selectedUserEmail || !interviewDate || !interviewTime) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/interviews/schedule-new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: selectedUserEmail,
          interviewDate: interviewDate,
          interviewTime: interviewTime + ' ' + interviewPeriod,
          interviewMode: interviewMode
        })
      });
      
      const result = await response.json();
      alert(result.message);
      setInterviewDate('');
      setInterviewTime('');
      setInterviewPeriod('AM');
      setInterviewMode('Online');
      setSelectedUserEmail('');
      setShowScheduleModal(false);
      fetchScheduledInterviews(); // Refresh scheduled list
    } catch (error) {
      console.error('Interview scheduling error:', error);
      alert('Failed to schedule interview.');
    }
  };

  const fetchJobs = async () => {
    if (!currentUser?.company) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs/company/${currentUser.company}`);
      if (response.ok) {
        const jobList = await response.json();
        setJobs(jobList);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    if (!jobTitle || !jobDescription) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: jobTitle,
          description: jobDescription,
          company: currentUser?.company || 'Company',
          postedBy: currentUser?.email || 'HR'
        })
      });
      
      if (response.ok) {
        alert('Job posted successfully!');
        setJobTitle('');
        setJobDescription('');
      } else {
        alert('Failed to post job.');
      }
    } catch (error) {
      console.error('Job posting error:', error);
      alert('Failed to post job.');
    }
  };

  // 🔍 Admin manually triggers ATS analysis for a specific resume
  const analyzeResumeNow = async (resumeId) => {
    if (!resumeId) return;
    try {
      setAnalyzingId(resumeId);

      const response = await fetch(`${API_BASE_URL}/api/resumes/${resumeId}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription: '' // later you can send specific JD for that resume
        })
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        alert(err.message || 'Failed to analyze resume');
        return;
      }

      // Optionally use the returned ScreeningResult if needed:
      // const result = await response.json();

      // Refresh screening data
      await fetchScreeningResults();
    } catch (error) {
      console.error('Error analyzing resume:', error);
      alert('Error analyzing resume');
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="admin-dashboard-body">
      {/* User Info */}
      <div className="user-info">
        <span className="username">{currentUser?.name || currentUser?.email || 'HR Manager'}</span>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Workspace Home */}
      <section id="home" className={activeSection === 'home' ? 'active' : ''}>
        <div className="container text-center">
          <h1 className="mb-5">HR Workspace</h1>
          <p className="mb-4">Select an option below:</p>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('postJob')}>
                📄<br />Post Job
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('viewResumes')}>
                📂<br />View Uploaded Resumes
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('screeningResults')}>
                📊<br />Screening Results
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('scheduleInterviews')}>
                📅<br />Schedule Interviews
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="option-card" onClick={() => showSection('manageJobs')}>
                🛠<br />Manage Job Listings
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Job Section */}
      <section id="postJob" className={activeSection === 'postJob' ? 'active' : ''}>
        <div className="container">
          <h2>Post Job</h2>
          <div className="card">
            <form onSubmit={handleJobSubmit}>
              <div className="form-group">
                <label>Job Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Enter job title" 
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Job Description</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  placeholder="Enter job description"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-success">Submit Job</button>
            </form>
          </div>
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>

      {/* View Uploaded Resumes Section */}
      <section id="viewResumes" className={activeSection === 'viewResumes' ? 'active' : ''}>
        <div className="container">
          <h2>Uploaded Resumes ({allResumes.length} total)</h2>
          
          {selectedResume ? (
            <div className="card">
              <div className="card-header d-flex justify-content-between">
                <h5>Resume Details</h5>
                <button className="btn btn-sm btn-secondary" onClick={() => setSelectedResume(null)}>Back to List</button>
              </div>
              <div className="card-body">
                <p><strong>File Name:</strong> {selectedResume.fileName}</p>
                <p><strong>Uploaded By:</strong> {selectedResume.uploadedBy}</p>
                <p><strong>Upload Date:</strong> {new Date(selectedResume.uploadedAt).toLocaleString()}</p>
                
                {/* PDF Preview */}
                {selectedResume.fileName.toLowerCase().endsWith('.pdf') ? (
                  <div className="mb-3">
                    <h6>Resume Preview:</h6>
                    <iframe 
                      src={`${API_BASE_URL}/api/resumes/${selectedResume.id}/preview`}
                      width="100%" 
                      height="600px" 
                      style={{border: '1px solid #ddd', borderRadius: '5px'}}
                      title="Resume Preview"
                    >
                      Your browser does not support PDF preview.
                    </iframe>
                  </div>
                ) : (
                  <div className="alert alert-info mb-3">
                    <strong>Preview not available:</strong> Only PDF files can be previewed. Please download to view this resume.
                  </div>
                )}
                
                <button 
                  className="btn btn-primary me-2"
                  onClick={() => downloadResume(selectedResume.id, selectedResume.fileName)}
                >
                  Download Resume
                </button>
              </div>
            </div>
          ) : (
            <div className="card">
              {allResumes.length === 0 ? (
                <p>No resumes uploaded yet.</p>
              ) : (
                <>
                  <div className="table-responsive">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>File Name</th>
                          <th>Uploaded By</th>
                          <th>Upload Date</th>
                          <th>Score</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allResumes
                          .slice((currentPage - 1) * resumesPerPage, currentPage * resumesPerPage)
                          .map(resume => {
                            const result = screeningResults.find(r => r.resumeId === resume.id);

                            return (
                              <tr key={resume.id}>
                                <td>{resume.fileName}</td>
                                <td>{resume.uploadedBy}</td>
                                <td>{new Date(resume.uploadedAt).toLocaleDateString()}</td>

                                {/* Score */}
                                <td>
                                  {result ? `${result.score}/100` : 'Not analyzed'}
                                </td>

                                {/* Status */}
                                <td>
                                  {result ? (
                                    result.shortlisted ? 
                                      <span className="badge bg-success">Shortlisted</span> : 
                                      <span className="badge bg-info">Analyzed</span>
                                  ) : (
                                    <span className="badge bg-secondary">Pending</span>
                                  )}
                                </td>

                                {/* Actions */}
                                <td>
                                  <button 
                                    className="btn btn-sm btn-info me-1"
                                    onClick={() => setSelectedResume(resume)}
                                  >
                                    View
                                  </button>

                                  <button 
                                    className="btn btn-sm btn-primary me-1"
                                    onClick={() => downloadResume(resume.id, resume.fileName)}
                                  >
                                    Download
                                  </button>

                                  <button
                                    className="btn btn-sm btn-warning"
                                    onClick={() => analyzeResumeNow(resume.id)}
                                    disabled={analyzingId === resume.id}
                                  >
                                    {analyzingId === resume.id
                                      ? 'Analyzing...'
                                      : result
                                        ? 'Re-analyze'
                                        : 'Analyze'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* Pagination */}
                  {allResumes.length > resumesPerPage && (
                    <div className="d-flex justify-content-center mt-3">
                      <nav>
                        <ul className="pagination">
                          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
                          </li>
                          {Array.from({ length: Math.ceil(allResumes.length / resumesPerPage) }, (_, i) => (
                            <li key={i + 1} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                              <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                            </li>
                          ))}
                          <li className={`page-item ${currentPage === Math.ceil(allResumes.length / resumesPerPage) ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
          
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>

      {/* Screening Results Section */}
      <section id="screeningResults" className={activeSection === 'screeningResults' ? 'active' : ''}>
        <div className="container">
          <h2>Screening Results</h2>
          <div className="card">
            {screeningResults.length === 0 || userApplications.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-inbox" style={{fontSize: '4rem', color: '#6c757d'}}></i>
                <h4 className="mt-3 text-muted">No Job Applications Submitted</h4>
                <p className="text-muted">There are currently no candidates who have applied for jobs.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>User Email</th>
                      <th>Job Title</th>
                      <th>Score</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {screeningResults.flatMap(result => {
                      const userApps = userApplications.filter(app => app.userEmail === result.userEmail);
                      
                      if (userApps.length === 0) {
                        return [];
                      }
                      
                      return userApps.map((app, index) => (
                        <tr key={`${result.id}-${app.id}`}>
                          <td>{index === 0 ? result.userEmail : ''}</td>
                          <td>{app.job?.title || 'Job not found'}</td>
                          <td>
                            <span className={`badge ${
                              result.score >= 80 ? 'bg-success' :
                              result.score >= 60 ? 'bg-warning' : 'bg-danger'
                            }`}>
                              {result.score}/100
                            </span>
                          </td>
                          <td>
                            {result.score >= 80 ? 
                              <span className="badge bg-success">Shortlisted</span> : 
                              <span className="badge bg-danger">Rejected</span>
                            }
                          </td>
                          <td>
                            {result.score < 80 ? (
                              <span className="badge bg-danger">Auto-Rejected</span>
                            ) : (
                              applicantEmails.includes(result.userEmail) ? (
                                scheduledEmails.includes(result.userEmail) ? (
                                  <button 
                                    className="btn btn-sm btn-success"
                                    onClick={() => {
                                      setSelectedUserEmail(result.userEmail);
                                      setShowScheduleModal(true);
                                    }}
                                  >
                                    Reschedule Interview
                                  </button>
                                ) : (
                                  <button 
                                    className="btn btn-sm btn-primary"
                                    onClick={() => {
                                      setSelectedUserEmail(result.userEmail);
                                      setShowScheduleModal(true);
                                    }}
                                  >
                                    Schedule Interview
                                  </button>
                                )
                              ) : (
                                <span className="text-muted small">Not applied</span>
                              )
                            )}
                          </td>
                        </tr>
                      ));
                    })}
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

      {/* Schedule Interviews Section */}
      <section id="scheduleInterviews" className={activeSection === 'scheduleInterviews' ? 'active' : ''}>
        <div className="container">
          <h2>Schedule Interviews</h2>
          <div className="card">
            <form onSubmit={scheduleInterview}>
              <div className="form-group">
                <label>Candidate Email</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Enter candidate email" 
                  value={selectedUserEmail}
                  onChange={(e) => setSelectedUserEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Interview Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <div className="d-flex">
                  <input 
                    type="time" 
                    className="form-control me-2" 
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    required
                  />
                  <select 
                    className="form-control" 
                    style={{maxWidth: '80px'}}
                    value={interviewPeriod}
                    onChange={(e) => setInterviewPeriod(e.target.value)}
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Interview Mode</label>
                <select 
                  className="form-control"
                  value={interviewMode}
                  onChange={(e) => setInterviewMode(e.target.value)}
                  required
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Schedule</button>
            </form>
          </div>
          <button className="btn btn-secondary back-btn" onClick={() => showSection('home')}>
            ⬅ Back
          </button>
        </div>
      </section>



      {/* Manage Job Listings Section */}
      <section id="manageJobs" className={activeSection === 'manageJobs' ? 'active' : ''}>
        <div className="container">
          <h2>Manage Job Listings</h2>
          <div className="card">
            {jobs.length === 0 ? (
              <p>No jobs posted yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Posted By</th>
                      <th>Posted Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map(job => (
                      <tr key={job.id}>
                        <td><strong>{job.title}</strong></td>
                        <td>{job.postedBy}</td>
                        <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={async () => {
                              if (window.confirm('Delete this job?')) {
                                try {
                                  await fetch(`${API_BASE_URL}/api/jobs/${job.id}`, { method: 'DELETE' });
                                  fetchJobs();
                                } catch (error) {
                                  console.error('Delete error:', error);
                                }
                              }
                            }}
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

      {/* Schedule Interview Modal */}
      {showScheduleModal && (
        <div className="modal" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Schedule Interview</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowScheduleModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={scheduleInterview}>
                  <div className="form-group mb-3">
                    <label>Candidate Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      value={selectedUserEmail}
                      readOnly
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Interview Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Time</label>
                    <div className="d-flex">
                      <input 
                        type="time" 
                        className="form-control me-2" 
                        value={interviewTime}
                        onChange={(e) => setInterviewTime(e.target.value)}
                        required
                      />
                      <select 
                        className="form-control" 
                        style={{maxWidth: '80px'}}
                        value={interviewPeriod}
                        onChange={(e) => setInterviewPeriod(e.target.value)}
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group mb-3">
                    <label>Interview Mode</label>
                    <select 
                      className="form-control"
                      value={interviewMode}
                      onChange={(e) => setInterviewMode(e.target.value)}
                      required
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                  <div className="modal-footer">
                    <button 
                      type="button" 
                      className="btn btn-secondary" 
                      onClick={() => setShowScheduleModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Schedule Interview
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
