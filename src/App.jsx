import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage';
import LoginModule from './components/LoginModule';
import UserLogin from './components/UserLogin';
import HRLogin from './components/HRLogin';
import UserWorkspace from './components/UserWorkspace';
import AdminDashboard from './components/AdminDashboard';
import ForgotPassword from './components/ForgotPassword';
import HRForgotPassword from './components/HRForgotPassword';
import ResetPassword from './components/ResetPassword';
import UserSignup from './components/UserSignup';
import HRSignup from './components/HRSignup';
import TestRoutes from './components/TestRoutes';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<LoginModule />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/hr-login" element={<HRLogin />} />
          <Route path="/user-workspace" element={<UserWorkspace />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/hr-forgot-password" element={<HRForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/user-signup" element={<UserSignup />} />
          <Route path="/hr-signup" element={<HRSignup />} />
          <Route path="/test" element={<TestRoutes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;