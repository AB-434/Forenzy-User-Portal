# Forenzy Development Guide

## Quick Start

### Option 1: Using the startup script (Windows)
```bash
# Double-click start-dev.bat or run in terminal:
start-dev.bat
```

### Option 2: Manual startup
```bash
# Install dependencies
npm install
cd backend && npm install && cd ..

# Run both servers with auto-reload
npm run dev:full

# Or run separately:
# Frontend (Terminal 1):
npm run dev

# Backend (Terminal 2):
npm run dev:backend
```

## Available Scripts

- `npm run dev` - Start frontend development server (Vite)
- `npm run dev:backend` - Start backend development server (Nodemon)
- `npm run dev:full` - Start both servers concurrently
- `npm run build` - Build frontend for production
- `npm run start:full` - Start both servers in production mode

## Development Features

✅ **Auto-reload enabled** - Both frontend and backend servers automatically restart on file changes
✅ **Fixed authentication** - Login/logout works properly without page reloads
✅ **Removed duplicate eye icons** - Only custom password visibility toggle appears
✅ **Proper routing** - All navigation uses React Router instead of window.location
✅ **Session management** - Proper authentication state management

## Database Setup

Make sure your MySQL database is running with the credentials in `backend/.env`:
- Host: localhost:3306
- Database: forenzy_db
- User: root
- Password: QAZWSXrfv9@#

## Ports

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Test Login

Use the sample users from SAMPLE_USERS.md or create a new account through the signup form.