# Forenzy Backend API

Complete Node.js backend for the Forenzy cybersecurity platform.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Database Setup**
   - Install MySQL and create database using `../database/schema.sql`
   - Update `.env` file with your database credentials

3. **Environment Configuration**
   - Copy `.env` file and update values:
     - Database credentials
     - JWT secret key
     - Frontend URL

4. **Start Server**
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Domains
- `GET /api/domains` - Get user domains
- `POST /api/domains` - Add new domain
- `DELETE /api/domains/:id` - Delete domain
- `GET /api/domains/:id/verification` - Get verification details
- `POST /api/domains/:id/verify` - Verify domain ownership

### Services
- `GET /api/services` - Get available security services
- `GET /api/services/domain/:id` - Get domain's active services
- `PUT /api/services/domain/:id` - Update domain services

### Subscriptions
- `GET /api/subscriptions/plans` - Get subscription plans
- `PUT /api/subscriptions/update` - Update user subscription
- `GET /api/subscriptions/history` - Get subscription history

## Features

- **JWT Authentication** - Secure token-based auth with session management
- **Plan-based Access Control** - Service access based on subscription tier
- **Domain Verification** - TXT/HTML/META verification methods
- **Rate Limiting** - API protection against abuse
- **CORS Configuration** - Secure cross-origin requests
- **Input Validation** - Request validation and sanitization
- **Error Handling** - Comprehensive error management
- **Security Headers** - Helmet.js security middleware

## Database Integration

- MySQL connection pooling for performance
- Prepared statements for SQL injection prevention
- Foreign key constraints for data integrity
- Optimized indexes for fast queries

## Security Features

- Password hashing with bcrypt
- JWT token validation
- Session management with expiration
- Rate limiting per IP
- CORS protection
- Security headers

## Development

- Hot reload with nodemon
- Environment-based configuration
- Structured logging
- Error handling middleware