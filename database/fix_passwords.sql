-- Password update script
-- NOTE: Replace with your own hashed passwords
USE forenzy_db;

-- Update users with properly hashed passwords
-- Use bcrypt to generate password hashes before running these queries
UPDATE users SET password_hash = 'YOUR_BCRYPT_HASH_HERE' WHERE email = 'user1@example.com';
UPDATE users SET password_hash = 'YOUR_BCRYPT_HASH_HERE' WHERE email = 'user2@example.com';
UPDATE users SET password_hash = 'YOUR_BCRYPT_HASH_HERE' WHERE email = 'user3@example.com';

-- Verify the update
SELECT email, LEFT(password_hash, 20) as password_preview FROM users;