# Forenzy Database Schema

## Overview
Complete MySQL database schema for the Forenzy cybersecurity platform backend integration.

## Database Structure

### Core Tables

**users** - User authentication and profile management
- Stores user credentials, company info, subscription plans
- Handles email verification and account status

**domains** - User's website domains
- Domain ownership and verification status
- Supports TXT, HTML, and META verification methods
- Unique constraint per user-domain combination

**security_services** - Available cybersecurity services
- 7 predefined services matching frontend
- JSON-based plan access control
- Service configuration and metadata

**domain_services** - Domain-service relationships
- Maps which services are active for each domain
- Stores service-specific configurations
- Supports service activation/deactivation

### Scanning & Results

**scan_jobs** - Security scan execution tracking
- Job status management (pending/running/completed/failed)
- Links domains with specific security services
- Execution timestamps and error handling

**scan_results** - Vulnerability findings storage
- CVSS scoring and CVE tracking
- Severity classification (Low/Medium/High/Critical)
- False positive management
- Status tracking (open/fixed/ignored)

**reports** - Generated security reports
- Multiple report types (vulnerability/compliance/summary)
- File storage paths and metadata
- Vulnerability count summaries

### User Management

**user_sessions** - Authentication session management
- JWT token storage and validation
- IP address and user agent tracking
- Session expiration handling

**notifications** - User alert system
- Scan completion and vulnerability alerts
- Domain verification notifications
- Subscription status updates

**subscription_history** - Payment and plan tracking
- Plan change history
- Payment status management
- INR currency support

### System Configuration

**api_keys** - External service integration
- Cybersecurity API credentials storage
- Service endpoint configuration
- Key rotation support

## Key Features

- **Plan-based Access Control**: JSON-based service access per subscription tier
- **Domain Verification**: Multiple verification methods (TXT/HTML/META)
- **Comprehensive Scanning**: Full scan lifecycle management
- **Security Results**: Detailed vulnerability tracking with CVSS scores
- **Session Management**: Secure authentication with token-based sessions
- **Notification System**: Real-time user alerts
- **Performance Optimized**: Strategic indexing for fast queries

## Usage

1. Run `schema.sql` to create the complete database structure
2. Default security services will be automatically inserted
3. All foreign key relationships and constraints are properly configured
4. Indexes are optimized for common query patterns

## Integration Points

- Frontend authentication flows
- Domain verification processes
- Service selection and configuration
- Scan result display
- Report generation
- Notification delivery