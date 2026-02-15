@echo off
echo Starting ATS React Application...
echo.
echo The application will be available at:
echo http://localhost:3010
echo.
echo Available routes to test:
echo - Homepage: http://localhost:3010/
echo - Login Module: http://localhost:3010/login
echo - User Login: http://localhost:3010/user-login
echo - HR Login: http://localhost:3010/hr-login
echo - User Signup: http://localhost:3010/user-signup
echo - HR Signup: http://localhost:3010/hr-signup
echo - Test Routes: http://localhost:3010/test
echo.
echo Press Ctrl+C to stop the server
echo.

set PORT=3010
serve -s build -l %PORT%