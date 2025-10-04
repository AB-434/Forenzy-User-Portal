-- Create a test user with known password
USE forenzy_db;

-- Delete existing test user if exists
DELETE FROM users WHERE email = 'test@forenzy.com';

-- Insert test user with properly hashed password for "password123"
INSERT INTO users (first_name, last_name, email, password_hash, company_name, subscription_plan, email_verified) 
VALUES ('Test', 'User', 'test@forenzy.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Test Company', 'Free', TRUE);

-- Verify the user was created
SELECT email, first_name, last_name, company_name, subscription_plan FROM users WHERE email = 'test@forenzy.com';