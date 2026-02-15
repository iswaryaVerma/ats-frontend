import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/ForgotPassword.css';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState('');
  const [userType, setUserType] = useState('');
  const [manualMode, setManualMode] = useState(false);
  const [manualToken, setManualToken] = useState('');
  const [manualUserType, setManualUserType] = useState('user');

  useEffect(() => {
    const tokenParam = searchParams.get('token');
    const typeParam = searchParams.get('type');
    
    if (tokenParam && typeParam) {
      setToken(tokenParam);
      setUserType(typeParam);
      setManualMode(false);
    } else {
      setManualMode(true);
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newPassword || !confirmPassword) {
      setMessage('Please fill in all fields.');
      setIsSuccess(false);
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match.');
      setIsSuccess(false);
      return;
    }
    
    if (newPassword.length < 6) {
      setMessage('Password must be at least 6 characters long.');
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: manualMode ? manualToken : token,
          newPassword: newPassword
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessage('Password reset successfully! Redirecting to login...');
        setIsSuccess(true);
        setTimeout(() => {
          const finalUserType = manualMode ? manualUserType : userType;
          navigate(finalUserType === 'hr' ? '/hr-login' : '/user-login');
        }, 2000);
      } else {
        setMessage(data.message || 'Failed to reset password.');
        setIsSuccess(false);
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  if (manualMode) {
    return (
      <div className="forgot-password-body">
        <div className="card">
          <h3 className="text-center">Reset Password</h3>
          <p className="text-center text-muted">Enter your reset token and new password</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="resetToken">Reset Token</label>
              <input
                type="text"
                className="form-control"
                id="resetToken"
                placeholder="Enter the token from your email"
                value={manualToken}
                onChange={(e) => setManualToken(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="userType">Account Type</label>
              <select
                className="form-control"
                id="userType"
                value={manualUserType}
                onChange={(e) => setManualUserType(e.target.value)}
                required
              >
                <option value="user">User Account</option>
                <option value="hr">HR Account</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                className="form-control"
                id="newPassword"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
              {isLoading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>

          {message && (
            <div className={`alert mt-3 ${isSuccess ? 'alert-success' : 'alert-danger'}`} role="alert">
              {message}
            </div>
          )}

          <div className="text-center mt-3">
            <Link to="/user-login">Back to User Login</Link> | <Link to="/hr-login">Back to HR Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-password-body">
      <div className="card">
        <h3 className="text-center">Reset Password</h3>
        <p className="text-center text-muted">Enter your new password</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              className="form-control"
              id="newPassword"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
            {isLoading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        {message && (
          <div className={`alert mt-3 ${isSuccess ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}

        <div className="text-center mt-3">
          <Link to={userType === 'hr' ? '/hr-login' : '/user-login'}>Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;