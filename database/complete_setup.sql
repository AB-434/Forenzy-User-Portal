-- Complete database setup for Forenzy
-- Run this script to set up all tables and initial data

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

-- Insert security services if they don't exist
INSERT IGNORE INTO security_services (service_name, service_type, description, icon_name, plan_access, is_active) VALUES
('Website Vulnerability Scanner', 'Security Testing', 'Comprehensive security scanning to identify vulnerabilities in your web applications', 'Security Testing', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Breach Attack Simulation', 'Penetration Testing', 'Simulated cyber attacks to test your security defenses and response capabilities', 'Penetration Testing', '{"Free": false, "Basic": true, "Premium": true}', TRUE),
('SSL Scanning', 'Certificate Management', 'Monitor and validate SSL certificates across all your domains and subdomains', 'Certificate Management', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Dark Web Monitoring', 'Threat Intelligence', 'Monitor dark web channels for stolen credentials and data breaches', 'Threat Intelligence', '{"Free": false, "Basic": false, "Premium": true}', TRUE),
('External Surface Scanning', 'Asset Discovery', 'Discover and monitor all external assets from your main domain to subdomains', 'Asset Discovery', '{"Free": false, "Basic": true, "Premium": true}', TRUE),
('Uptime Monitoring', 'Performance', '24/7 monitoring of your website availability and performance metrics', 'Performance', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Brand Protection', 'Brand Security', 'Protect your brand from domain squatting, typosquatting, and impersonation', 'Brand Security', '{"Free": false, "Basic": false, "Premium": true}', TRUE);

-- Update existing users to have proper subscription plans if they don't
UPDATE users SET subscription_plan = 'Free' WHERE subscription_plan IS NULL OR subscription_plan = '';

SELECT 'Database setup completed successfully!' as message;