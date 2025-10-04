-- Add sample scan results for testing Reports section
-- Run this after you have domains in your database

-- First, ensure scan_results table exists
CREATE TABLE IF NOT EXISTS scan_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NOT NULL,
    vulnerability_type VARCHAR(100) NOT NULL,
    severity ENUM('low', 'medium', 'high', 'critical') NOT NULL,
    description TEXT,
    affected_url VARCHAR(500),
    recommendation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE
);

-- Insert sample scan results (replace user_id and domain_id with actual values)
-- You can run this query after replacing the IDs:
-- INSERT INTO scan_results (user_id, domain_id, vulnerability_type, severity, description, affected_url, recommendation) VALUES
-- (1, 1, 'SQL Injection', 'high', 'Potential SQL injection vulnerability detected in login form', '/login', 'Use parameterized queries and input validation'),
-- (1, 1, 'XSS', 'medium', 'Cross-site scripting vulnerability in search functionality', '/search', 'Implement proper input sanitization and output encoding'),
-- (1, 1, 'SSL Certificate', 'low', 'SSL certificate expires in 30 days', '/', 'Renew SSL certificate before expiration'),
-- (1, 1, 'Weak Password Policy', 'medium', 'Password policy allows weak passwords', '/register', 'Implement stronger password requirements'),
-- (1, 1, 'Missing Security Headers', 'low', 'Missing X-Frame-Options header', '/', 'Add security headers to prevent clickjacking');