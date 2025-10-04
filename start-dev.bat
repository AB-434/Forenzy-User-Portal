@echo off
echo Starting Forenzy Development Servers...
echo.
echo Installing dependencies if needed...
call npm install
cd backend
call npm install
cd ..
echo.
echo Starting both frontend and backend servers...
npm run dev:full