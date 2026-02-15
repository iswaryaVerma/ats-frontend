import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';
import '../styles/UserSignup.css';

const UserSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    skills: ''
  });
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsSuccess(false);

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match!');
      setIsSuccess(false);
      return;
    }

    if (formData.password.length < 6) {
      setMessage('Password must be at least 6 characters long!');
      setIsSuccess(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/user/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          skills: formData.skills,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        // backend sends { message: "Email already registered" } etc.
        setMessage(data.message || 'Failed to create account.');
        setIsSuccess(false);
        return;
      }

      setMessage(data.message || 'Account created successfully! Redirecting to login...');
      setIsSuccess(true);

      setTimeout(() => {
        navigate('/user-login');
      }, 2000);
    } catch (err) {
      setMessage('Something went wrong. Please try again.');
      setIsSuccess(false);
    }
  };

  return (
    <div className="user-signup-body">
      <div className="card">
        <h3 className="text-center">User Registration</h3>
        <p className="text-center text-muted">Create your account to get started</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills</label>
            <input
              type="text"
              className="form-control"
              id="skills"
              name="skills"
              placeholder="e.g., Java, Python, React"
              value={formData.skills}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>

          <button type="submit" className="btn btn-success btn-block">Create Account</button>
        </form>

        {message && (
          <div className={`alert mt-3 ${isSuccess ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}

        <div className="text-center mt-3">
          <span>Already have an account? </span>
          <Link to="/user-login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default UserSignup;
