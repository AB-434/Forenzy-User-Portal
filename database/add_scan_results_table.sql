-- Create scan_results table if it doesn't exist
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
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    INDEX idx_user_domain (user_id, domain_id),
    INDEX idx_severity (severity),
    INDEX idx_created_at (created_at)
);

-- Insert some sample scan results for testing (optional)
-- INSERT INTO scan_results (user_id, domain_id, vulnerability_type, severity, description, affected_url, recommendation) VALUES
-- (1, 1, 'SQL Injection', 'high', 'Potential SQL injection vulnerability detected in login form', '/login', 'Use parameterized queries and input validation'),
-- (1, 1, 'XSS', 'medium', 'Cross-site scripting vulnerability in search functionality', '/search', 'Implement proper input sanitization and output encoding'),
-- (1, 1, 'SSL Certificate', 'low', 'SSL certificate expires in 30 days', '/', 'Renew SSL certificate before expiration');