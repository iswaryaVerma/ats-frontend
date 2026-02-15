# ATS Frontend - Intelligent Resume Screening System

## Overview
This is a React-based frontend application for the Intelligent Requirement & Resume Screening System (IRRSS). The application provides separate interfaces for job seekers (Users) and HR personnel.

## Features
- **Homepage**: Landing page with system overview, features, and contact information
- **User Portal**: Job seeker interface with resume upload, job matching, and career tips
- **HR Portal**: HR interface with job posting, resume screening, and candidate management
- **Authentication**: Separate login/signup for Users and HR personnel
- **Profile Management**: User and HR profile icons with detailed information
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure
```
src/
├── components/           # React components
│   ├── Homepage.jsx     # Landing page
│   ├── LoginModule.jsx  # Login selection page
│   ├── UserLogin.jsx    # User login form
│   ├── HRLogin.jsx      # HR login form
│   ├── UserSignup.jsx   # User registration
│   ├── HRSignup.jsx     # HR registration
│   ├── UserWorkspace.jsx # User dashboard
│   ├── AdminDashboard.jsx # HR dashboard
│   ├── ForgotPassword.jsx # User password reset
│   ├── HRForgotPassword.jsx # HR password reset
│   └── TestRoutes.jsx   # Route testing component
├── styles/              # CSS files (separate for each component)
└── App.jsx             # Main app with routing
```

## Available Routes
- `/` - Homepage
- `/login` - Login selection (User or HR)
- `/user-login` - User login page
- `/hr-login` - HR login page
- `/user-signup` - User registration
- `/hr-signup` - HR registration
- `/forgot-password` - User password reset
- `/hr-forgot-password` - HR password reset
- `/user-workspace` - User dashboard (requires login)
- `/admin-dashboard` - HR dashboard (requires login)
- `/test` - Route testing page

## How to Run

### Method 1: Using the batch file
1. Double-click `start-app.bat`
2. The application will start on http://localhost:3010

### Method 2: Manual start
1. Open command prompt in the project directory
2. Run: `serve -s build -l 3010`
3. Open http://localhost:3010 in your browser

## Testing the Application

### User Flow:
1. Go to homepage (/)
2. Click "Login" → "Login as User"
3. Create account via "Signup" or use existing credentials
4. Access user workspace with profile icon showing user details
5. Test features: Upload Resume, View Results, Job Suggestions, etc.

### HR Flow:
1. Go to homepage (/)
2. Click "Login" → "Login as HR"
3. Use demo credentials: hr@example.com / 123456
4. Or create new HR account via "Sign Up"
5. Access HR dashboard with profile icon showing HR details
6. Test features: Post Job, View Resumes, Schedule Interviews, etc.

### Demo Credentials:
- **HR Login**: hr@example.com / 123456
- **User Login**: Create account via signup or use any registered email/password

## Key Features Implemented:

### ✅ Homepage
- Hero section with call-to-action
- Features showcase
- How it works steps
- About section
- Contact form
- Footer

### ✅ Authentication System
- User and HR separate login/signup
- Password validation
- Forgot password functionality
- Local storage for demo purposes

### ✅ User Workspace
- Profile icon with user details (name, email, skills, phone)
- Resume upload section
- Job suggestions with skill matching
- Resume improvement tips
- Quick tips for job seekers
- Job matching results
- Activity history
- Logout functionality

### ✅ HR Dashboard
- Profile icon with HR details (name, email, company, department, position)
- Job posting form
- Resume viewing interface
- Screening results
- Interview scheduling
- Analytics dashboard
- Job listing management
- Notification system
- Settings panel
- Logout functionality

### ✅ Responsive Design
- Mobile-friendly interface
- Bootstrap-like grid system
- Responsive navigation
- Adaptive layouts

## Technical Details
- **Framework**: React 18.2.0
- **Routing**: React Router DOM 6.3.0
- **Styling**: Custom CSS with Bootstrap-like utilities
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: LocalStorage for demo data
- **Build Tool**: Create React App
- **Deployment**: Static build with serve

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes
- This is a frontend-only application using localStorage for demo purposes
- In production, integrate with a proper backend API
- All form submissions currently show success messages without actual processing
- Profile data persists in localStorage between sessions
- The application is fully functional for demonstration purposes

## Troubleshooting
1. If port 3010 is busy, change the port in start-app.bat
2. Clear browser cache if styles don't load properly
3. Check console for any JavaScript errors
4. Ensure all dependencies are installed: `npm install`

## Future Enhancements
- Backend API integration
- Real file upload functionality
- Email notifications
- Advanced search and filtering
- Real-time chat support
- Dashboard analytics with charts
- PDF resume parsing
- Job recommendation algorithms