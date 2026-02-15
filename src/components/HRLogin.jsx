import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/HRLogin.css';

const HRLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/hr/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Invalid email or password. Please try again.');
      }

      const data = await res.json(); // { token, hr }
      const { token, hr } = data;

      // Store token and hr info
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(hr));

      navigate('/admin-dashboard');
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hr-login-body">
      <div className="login-box">
        <h2>HR Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="HR Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </span>
          </div>

          <button
            type="submit"
            className={`btn btn-dark btn-block btn-login ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? '' : 'Login'}
          </button>
        </form>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <div className="links">
          <Link to="/hr-forgot-password">Forgot Password?</Link> | 
          <Link to="/hr-signup"> Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default HRLogin;
