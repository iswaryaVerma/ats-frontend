import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';

function Homepage() {
  const handleImageMouseOver = useCallback((e, scale, rotate) => {
    e.target.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
  }, []);

  const handleImageMouseOut = useCallback((e) => {
    e.target.style.transform = 'scale(1) rotate(0deg)';
  }, []);

  const handleCardMouseOver = useCallback((e) => {
    e.currentTarget.style.transform = 'translateY(-10px)';
    e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
  }, []);

  const handleCardMouseOut = useCallback((e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  }, []);

  return (
    <div style={{background: 'linear-gradient(135deg, #74ebd5 0%, #9face6 100%)', minHeight: '100vh'}}>
      
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark" style={{marginBottom: '0'}}>
        <div className="container">
          <Link className="navbar-brand" to="/">Intelligent Requirement & Resume Screening System</Link>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <a href="#home" style={{color: 'white', margin: '0 15px', textDecoration: 'none'}}>Home</a>
            <a href="#about" style={{color: 'white', margin: '0 15px', textDecoration: 'none'}}>About</a>
            <a href="#features" style={{color: 'white', margin: '0 15px', textDecoration: 'none'}}>Features</a>
            <a href="#steps" style={{color: 'white', margin: '0 15px', textDecoration: 'none'}}>Steps</a>
            <Link to="/login" style={{backgroundColor: '#007bff', color: 'white', padding: '8px 16px', borderRadius: '4px', textDecoration: 'none', marginLeft: '15px'}}>Login</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div id="home" style={{backgroundColor: 'rgba(255,255,255,0.9)', margin: '40px 20px', padding: '60px 20px', borderRadius: '12px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', top: '10%', left: '10%', width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '50%', animation: 'float 3s ease-in-out infinite'}} aria-hidden="true"></div>
        <div style={{position: 'absolute', top: '60%', right: '15%', width: '30px', height: '30px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '50%', animation: 'float 4s ease-in-out infinite reverse'}} aria-hidden="true"></div>
        <h1 style={{fontSize: '3rem', color: '#333', marginBottom: '20px', animation: 'fadeInDown 1s ease-out'}}>Intelligent Requirement & Resume Screening System</h1>
        <p style={{fontSize: '1.2rem', color: '#666', marginBottom: '30px', animation: 'fadeInUp 1.2s ease-out'}}>Automating recruitment with AI to match the best candidates effortlessly.</p>
        <Link to="/login" style={{backgroundColor: '#007bff', color: 'white', padding: '15px 30px', borderRadius: '25px', textDecoration: 'none', fontSize: '1.1rem', display: 'inline-block', marginBottom: '40px', transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(0,123,255,0.3)'}}>Let&apos;s Start</Link>
        <div style={{marginTop: '30px'}}>
          <img src="https://vitalflux.com/wp-content/uploads/2022/11/resume-screening-and-shortlisting-using-machine-learning-640x317.png" 
               alt="Resume Screening" style={{maxWidth: '100%', borderRadius: '8px', animation: 'zoomIn 1.5s ease-out'}} />
        </div>
      </div>

      {/* Features Section */}
      <div id="features" style={{backgroundColor: 'rgba(255,255,255,0.9)', margin: '40px 20px', padding: '60px 20px', borderRadius: '12px', textAlign: 'center'}}>
        <h2 style={{color: '#004085', marginBottom: '40px', fontSize: '2.5rem', animation: 'bounceIn 1.5s ease-out'}}>Key Features</h2>
        <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '30px'}}>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', padding: '20px', transition: 'transform 0.3s ease'}}>
            <img src="https://img.icons8.com/color/96/artificial-intelligence.png" alt="Smart Screening" 
                 style={{width: '80px', marginBottom: '15px', transition: 'transform 0.3s ease'}} 
                 onMouseOver={(e) => handleImageMouseOver(e, 1.2, 10)}
                 onMouseOut={handleImageMouseOut} />
            <h5 style={{color: '#333', marginBottom: '10px'}}>Smart Screening</h5>
            <p style={{color: '#666'}}>AI-based resume parsing and matching with job requirements.</p>
          </div>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', padding: '20px', transition: 'transform 0.3s ease'}}>
            <img src="https://img.icons8.com/color/96/teamwork.png" alt="Candidate Ranking" 
                 style={{width: '80px', marginBottom: '15px', transition: 'transform 0.3s ease'}}
                 onMouseOver={(e) => handleImageMouseOver(e, 1.2, 10)}
                 onMouseOut={handleImageMouseOut} />
            <h5 style={{color: '#333', marginBottom: '10px'}}>Candidate Ranking</h5>
            <p style={{color: '#666'}}>Automatically ranks resumes based on relevance and skills.</p>
          </div>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', padding: '20px', transition: 'transform 0.3s ease'}}>
            <img src="https://img.icons8.com/color/96/speed.png" alt="Faster Hiring" 
                 style={{width: '80px', marginBottom: '15px', transition: 'transform 0.3s ease'}}
                 onMouseOver={(e) => handleImageMouseOver(e, 1.2, 10)}
                 onMouseOut={handleImageMouseOut} />
            <h5 style={{color: '#333', marginBottom: '10px'}}>Faster Hiring</h5>
            <p style={{color: '#666'}}>Reduce manual effort and accelerate recruitment decisions.</p>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div id="steps" style={{backgroundColor: 'rgba(255,255,255,0.9)', margin: '40px 20px', padding: '60px 20px', borderRadius: '12px', textAlign: 'center'}}>
        <h2 style={{color: '#004085', marginBottom: '40px', fontSize: '2.5rem'}}>How It Works</h2>
        <div style={{display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '30px'}}>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'all 0.3s ease'}}
               onMouseOver={handleCardMouseOver}
               onMouseOut={handleCardMouseOut}>
            <div style={{fontSize: '3rem', marginBottom: '15px'}} role="img" aria-label="Upload">📤</div>
            <h5 style={{color: '#333', marginBottom: '10px'}}>Step 1</h5>
            <p style={{color: '#666'}}>Upload job requirements and candidate resumes into the system.</p>
          </div>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'all 0.3s ease'}}
               onMouseOver={handleCardMouseOver}
               onMouseOut={handleCardMouseOut}>
            <div style={{fontSize: '3rem', marginBottom: '15px'}} role="img" aria-label="AI Processing">🤖</div>
            <h5 style={{color: '#333', marginBottom: '10px'}}>Step 2</h5>
            <p style={{color: '#666'}}>AI automatically screens and ranks candidates by relevance.</p>
          </div>
          <div style={{flex: '1', minWidth: '250px', maxWidth: '300px', backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'all 0.3s ease'}}
               onMouseOver={handleCardMouseOver}
               onMouseOut={handleCardMouseOut}>
            <div style={{fontSize: '3rem', marginBottom: '15px'}} role="img" aria-label="Complete">✅</div>
            <h5 style={{color: '#333', marginBottom: '10px'}}>Step 3</h5>
            <p style={{color: '#666'}}>HR managers review the shortlist and schedule interviews.</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="about" style={{backgroundColor: 'rgba(255,255,255,0.9)', margin: '40px 20px', padding: '60px 20px', borderRadius: '12px', textAlign: 'center'}}>
        <h2 style={{color: '#004085', marginBottom: '30px', fontSize: '2.5rem'}}>About the System</h2>
        <p style={{color: '#333', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '30px', maxWidth: '800px', margin: '0 auto 30px'}}>
          The Intelligent Requirement & Resume Screening System (IRRSS) uses advanced AI and NLP 
          to transform recruitment. It eliminates repetitive manual screening, accelerates hiring, 
          and ensures HR managers focus only on interviewing the most relevant candidates.
        </p>
      </div>

      {/* Footer */}
      <footer style={{backgroundColor: '#343a40', color: 'white', padding: '20px', textAlign: 'center'}}>
        <p>&copy; 2025 Intelligent Requirement & Resume Screening System | All Rights Reserved</p>
      </footer>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}

export default Homepage;