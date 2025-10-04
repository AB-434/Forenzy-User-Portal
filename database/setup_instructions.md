# Database Setup Instructions

## Prerequisites
- MySQL Server installed and running
- MySQL client or phpMyAdmin access

## Setup Steps

1. **Create Database and Tables**
   ```sql
   mysql -u root -p < schema.sql
   ```

2. **Insert Sample Data**
   ```sql
   mysql -u root -p < sample_data.sql
   ```

## Sample Users (Password: "password123" for all)

| Email | Company | Plan | Status |
|-------|---------|------|--------|
| john.doe@example.com | TechCorp Inc | Premium | Verified |
| jane.smith@startup.com | StartupXYZ | Basic | Verified |
| mike@freelancer.com | Freelance Solutions | Free | Verified |
| sarah@ecommerce.com | E-Commerce Plus | Premium | Verified |
| david@agency.com | Digital Agency | Basic | Unverified |

## Sample Domains

- **techcorp.com** (Verified) - 3 vulnerabilities found
- **startupxyz.io** (Verified) - 1 vulnerability found  
- **freelancer.dev** (Verified) - 1 vulnerability found
- **ecommerce.shop** (Verified) - Clean scan
- **digitalagency.net** (Unverified) - Pending setup

## Test Data Includes

- **5 Users** with different subscription plans
- **9 Domains** with various verification statuses
- **7 Scan Jobs** in different states (completed/running/pending)
- **7 Vulnerabilities** with different severity levels
- **6 Reports** generated for domains
- **7 Notifications** for users
- **9 Subscription** history records
- **4 API Keys** for external services

## Login Credentials

All users have the same password: `password123`

Use any of the sample emails to test the login functionality.