# Authentication Setup Guide

## Overview
The Forenzy platform uses secure JWT-based authentication with bcrypt password hashing.

## Password Security
- **Hashing Algorithm**: bcrypt with salt rounds = 12
- **Password Storage**: Only hashed passwords are stored in database
- **Session Management**: JWT tokens with 7-day expiration

## Setup Instructions

### 1. Environment Configuration
Copy `.env.example` to `.env` and configure:
```bash
cp backend/.env.example backend/.env
```

Update the following values in `.env`:
```
DB_HOST=your_database_host
DB_USER=your_database_username  
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
JWT_SECRET=your_secure_jwt_secret_key
```

### 2. Database Setup
Run the SQL schema files in order:
1. `database/schema.sql` - Creates tables
2. `database/sample_data.sql` - Adds sample users (optional)

### 3. Password Hash Generation
To generate password hashes for existing users:
```bash
cd backend
node generate_hash.js your_password_here
```

### 4. Testing Authentication
Run the authentication test:
```bash
cd backend
node test_auth.js
```

## API Endpoints

### Register
```
POST /api/auth/register
Body: {
  "firstName": "John",
  "lastName": "Doe", 
  "email": "john@example.com",
  "company": "Example Corp",
  "password": "securePassword123"
}
```

### Login
```
POST /api/auth/login
Body: {
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Logout
```
POST /api/auth/logout
Headers: {
  "Authorization": "Bearer <jwt_token>"
}
```

## Security Features
✅ **Password Hashing**: bcrypt with 12 salt rounds
✅ **JWT Tokens**: Secure session management
✅ **Session Validation**: Database-backed session verification
✅ **Input Validation**: Email format and required field validation
✅ **Error Handling**: Secure error messages without information leakage

## Troubleshooting

### Common Issues
1. **"Invalid credentials"** - Check email/password combination
2. **"Email already registered"** - User already exists in database
3. **"Network error"** - Check backend server is running on port 5000
4. **"Invalid token"** - Token expired or invalid, user needs to login again

### Debug Mode
Enable debug logging by adding to your `.env`:
```
NODE_ENV=development
```

This will show detailed authentication logs in the console.