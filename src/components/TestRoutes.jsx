import React from 'react';
import { Link } from 'react-router-dom';

const TestRoutes = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Route Testing Page</h2>
      <p>Click on the links below to test all routes:</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', maxWidth: '600px' }}>
        <Link to="/" style={{ padding: '10px', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          Homepage
        </Link>
        
        <Link to="/login" style={{ padding: '10px', background: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          Login Module
        </Link>
        
        <Link to="/user-login" style={{ padding: '10px', background: '#17a2b8', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          User Login
        </Link>
        
        <Link to="/hr-login" style={{ padding: '10px', background: '#343a40', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          HR Login
        </Link>
        
        <Link to="/user-signup" style={{ padding: '10px', background: '#fd7e14', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          User Signup
        </Link>
        
        <Link to="/hr-signup" style={{ padding: '10px', background: '#6f42c1', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          HR Signup
        </Link>
        
        <Link to="/forgot-password" style={{ padding: '10px', background: '#dc3545', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          Forgot Password
        </Link>
        
        <Link to="/hr-forgot-password" style={{ padding: '10px', background: '#e83e8c', color: 'white', textDecoration: 'none', borderRadius: '5px', textAlign: 'center' }}>
          HR Forgot Password
        </Link>
      </div>
      
      <div style={{ marginTop: '30px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Test Instructions:</h3>
        <ol>
          <li><strong>Homepage:</strong> Should show the landing page with hero section, features, and contact form</li>
          <li><strong>Login Module:</strong> Should show options to login as User or HR</li>
          <li><strong>User Login:</strong> Use any email/password you registered, or test with demo data</li>
          <li><strong>HR Login:</strong> Use hr@example.com / 123456 or any registered HR account</li>
          <li><strong>User Signup:</strong> Create a new user account</li>
          <li><strong>HR Signup:</strong> Create a new HR account</li>
          <li><strong>Forgot Password:</strong> Test password reset functionality</li>
        </ol>
      </div>
    </div>
  );
};

export default TestRoutes;