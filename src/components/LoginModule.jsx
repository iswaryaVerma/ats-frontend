import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LoginModule.css';

const LoginModule = () => {
  return (
    <div className="login-module-body">
      <div className="container-custom">
        {/* Left Content */}
        <div className="left-section">
          <h1>Intelligent Requirement & Resume Screening System</h1>
          <p>
            Welcome to your smart assistant for resume filtering and ranking.  
            Save time, improve hiring efficiency, and focus on the best candidates using our AI-powered system.  
            Upload resumes and job descriptions, and let the system do the heavy lifting!
          </p>
          <div className="btn-group-custom">
            <Link to="/user-login" className="btn btn-primary btn-custom">Login as User</Link>
            <Link to="/hr-login" className="btn btn-dark btn-custom">Login as HR</Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="right-section">
          <img src="https://interviewdesk.ai/wp-content/uploads/2024/07/The-Advent-of-Resume-Screening-Automation-669x502.jpg" alt="HR AI Screening Illustration" />
        </div>
      </div>
    </div>
  );
};

export default LoginModule;