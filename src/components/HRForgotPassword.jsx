import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/HRForgotPassword.css';

const HRForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setMessage('Please enter a valid HR email address.');
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          userType: 'hr'
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('Password reset link has been sent to your HR email address.');
        setIsSuccess(true);
      } else {
        setMessage(data.message || 'Failed to send reset email.');
        setIsSuccess(false);
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="hr-forgot-password-body">
      <div className="card">
        <h3 className="text-center">HR Password Reset</h3>
        <p className="text-center text-muted">Enter your HR email to reset your password</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="hrEmail">HR Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              id="hrEmail" 
              placeholder="Enter your HR email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-dark btn-block" disabled={isLoading}>
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        {message && (
          <div className={`alert mt-3 ${isSuccess ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}

        <div className="text-center mt-3">
          <Link to="/hr-login">Back to HR Login</Link>
        </div>
      </div>
    </div>
  );
};

export default HRForgotPassword;
