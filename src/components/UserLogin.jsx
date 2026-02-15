import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/UserLogin.css';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/user/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Invalid Email or Password!');
      }

      const data = await res.json(); // { token, user }
      const { token, user } = data;

      // Store token and user info for session use
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));

      // redirect to user workspace
      navigate('/user-workspace');
    } catch (err) {
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="user-login-body">
      <div className="card">
        <h3 className="text-center">User Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="loginEmail">Email</label>
            <input
              type="email"
              className="form-control"
              id="loginEmail"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword">Password</label>
            <input
              type="password"
              className="form-control"
              id="loginPassword"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-success btn-block">
            Login
          </button>
        </form>

        <p className="mt-3 text-center">
          <Link to="/user-signup">Signup</Link> |
          <Link to="/forgot-password"> Forgot Password?</Link>
        </p>

        {errorMessage && <p className="text-danger text-center">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default UserLogin;
