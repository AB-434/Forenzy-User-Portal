-- Sample Data for Forenzy Database
USE forenzy_db;

-- Insert sample users
INSERT INTO users (first_name, last_name, email, password_hash, company_name, subscription_plan, email_verified) VALUES
('John', 'Doe', 'john.doe@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'TechCorp Inc', 'Premium', TRUE),
('Jane', 'Smith', 'jane.smith@startup.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'StartupXYZ', 'Basic', TRUE),
('Mike', 'Johnson', 'mike@freelancer.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Freelance Solutions', 'Free', TRUE),
('Sarah', 'Wilson', 'sarah@ecommerce.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'E-Commerce Plus', 'Premium', TRUE),
('David', 'Brown', 'david@agency.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Digital Agency', 'Basic', FALSE);

-- Insert sample domains
INSERT INTO domains (user_id, domain_name, is_verified, verification_method, verification_token) VALUES
(1, 'techcorp.com', TRUE, 'TXT', 'abc123def456ghi789'),
(1, 'api.techcorp.com', TRUE, 'HTML', 'xyz789uvw456rst123'),
(1, 'blog.techcorp.com', FALSE, NULL, 'mno345pqr678stu901'),
(2, 'startupxyz.io', TRUE, 'META', 'def456ghi789jkl012'),
(2, 'app.startupxyz.io', FALSE, NULL, 'ghi789jkl012mno345'),
(3, 'freelancer.dev', TRUE, 'TXT', 'jkl012mno345pqr678'),
(4, 'ecommerce.shop', TRUE, 'HTML', 'pqr678stu901vwx234'),
(4, 'admin.ecommerce.shop', TRUE, 'TXT', 'stu901vwx234yz567'),
(5, 'digitalagency.net', FALSE, NULL, 'vwx234yz567abc890');

-- Insert domain services (which services are active for each domain)
INSERT INTO domain_services (domain_id, service_id, configuration) VALUES
(1, 1, '{"scan_frequency": "daily", "depth": "comprehensive"}'),
(1, 2, '{"test_types": ["phishing", "social_engineering"]}'),
(1, 3, '{"certificate_monitoring": true, "expiry_alerts": 30}'),
(1, 4, '{"monitoring_channels": ["forums", "marketplaces"]}'),
(2, 1, '{"scan_frequency": "weekly", "depth": "standard"}'),
(2, 2, '{"test_types": ["phishing"]}'),
(4, 1, '{"scan_frequency": "daily", "depth": "comprehensive"}'),
(6, 1, '{"scan_frequency": "weekly", "depth": "basic"}'),
(7, 1, '{"scan_frequency": "daily", "depth": "comprehensive"}'),
(7, 3, '{"certificate_monitoring": true, "expiry_alerts": 15}'),
(8, 1, '{"scan_frequency": "weekly", "depth": "standard"}');

-- Insert sample scan jobs
INSERT INTO scan_jobs (domain_id, service_id, status, scan_type, started_at, completed_at) VALUES
(1, 1, 'completed', 'vulnerability_scan', '2024-01-15 10:00:00', '2024-01-15 10:45:00'),
(1, 2, 'completed', 'penetration_test', '2024-01-15 14:00:00', '2024-01-15 16:30:00'),
(1, 3, 'completed', 'ssl_scan', '2024-01-16 09:00:00', '2024-01-16 09:15:00'),
(2, 1, 'completed', 'vulnerability_scan', '2024-01-16 11:00:00', '2024-01-16 11:30:00'),
(4, 1, 'running', 'vulnerability_scan', '2024-01-17 08:00:00', NULL),
(6, 1, 'completed', 'vulnerability_scan', '2024-01-17 15:00:00', '2024-01-17 15:25:00'),
(7, 1, 'pending', 'vulnerability_scan', NULL, NULL);

-- Insert sample scan results
INSERT INTO scan_results (scan_job_id, vulnerability_type, severity, title, description, affected_url, recommendation, cvss_score, cve_id, status) VALUES
(1, 'XSS', 'High', 'Cross-Site Scripting in Contact Form', 'Reflected XSS vulnerability found in contact form input validation', 'https://techcorp.com/contact', 'Implement proper input sanitization and output encoding', 7.5, 'CVE-2023-1234', 'open'),
(1, 'SQL Injection', 'Critical', 'SQL Injection in Login Page', 'SQL injection vulnerability in user authentication', 'https://techcorp.com/login', 'Use parameterized queries and input validation', 9.8, 'CVE-2023-5678', 'open'),
(1, 'Information Disclosure', 'Medium', 'Server Information Disclosure', 'Server version information exposed in HTTP headers', 'https://techcorp.com/', 'Configure server to hide version information', 5.3, NULL, 'open'),
(2, 'Phishing Susceptibility', 'High', 'Phishing Test Failed', 'Users clicked on phishing email links during simulation', NULL, 'Conduct security awareness training for employees', 7.0, NULL, 'open'),
(3, 'SSL Configuration', 'Low', 'Weak SSL Cipher Suite', 'Server supports weak SSL cipher suites', 'https://techcorp.com/', 'Update SSL configuration to use strong cipher suites only', 3.7, NULL, 'fixed'),
(4, 'XSS', 'Medium', 'Stored XSS in User Profile', 'Stored cross-site scripting in user profile fields', 'https://startupxyz.io/profile', 'Implement input validation and output encoding', 6.1, NULL, 'open'),
(6, 'Directory Traversal', 'High', 'Path Traversal Vulnerability', 'Directory traversal vulnerability in file upload', 'https://freelancer.dev/upload', 'Implement proper file path validation', 7.8, 'CVE-2023-9012', 'open');

-- Insert sample reports
INSERT INTO reports (domain_id, report_type, title, total_vulnerabilities, critical_count, high_count, medium_count, low_count) VALUES
(1, 'vulnerability', 'TechCorp Security Assessment - January 2024', 3, 1, 1, 1, 0),
(1, 'compliance', 'TechCorp OWASP Compliance Report', 3, 1, 1, 1, 0),
(2, 'vulnerability', 'StartupXYZ Penetration Test Results', 1, 0, 1, 0, 0),
(4, 'vulnerability', 'StartupXYZ App Security Scan', 1, 0, 0, 1, 0),
(6, 'vulnerability', 'Freelancer.dev Security Assessment', 1, 0, 1, 0, 0),
(7, 'summary', 'E-Commerce Security Summary - Q1 2024', 0, 0, 0, 0, 0);

-- Insert sample notifications
INSERT INTO notifications (user_id, type, title, message, is_read, related_domain_id, related_scan_id) VALUES
(1, 'vulnerability_found', 'Critical Vulnerability Detected', 'A critical SQL injection vulnerability was found on techcorp.com', FALSE, 1, 1),
(1, 'scan_complete', 'Security Scan Completed', 'Vulnerability scan for techcorp.com has been completed', TRUE, 1, 1),
(1, 'domain_verified', 'Domain Verified Successfully', 'Domain api.techcorp.com has been verified', TRUE, 2, NULL),
(2, 'vulnerability_found', 'High Risk Vulnerability Found', 'Phishing test revealed security awareness issues', FALSE, 4, 2),
(2, 'scan_complete', 'Penetration Test Complete', 'Penetration testing for startupxyz.io completed', TRUE, 4, 4),
(3, 'vulnerability_found', 'Security Issue Detected', 'Path traversal vulnerability found on freelancer.dev', FALSE, 6, 6),
(4, 'scan_complete', 'Scan In Progress', 'Security scan for ecommerce.shop is currently running', TRUE, 7, 5);

-- Insert subscription history
INSERT INTO subscription_history (user_id, plan_name, payment_status, amount, currency) VALUES
(1, 'Free', 'paid', 0, 'INR'),
(1, 'Premium', 'paid', 999, 'INR'),
(2, 'Free', 'paid', 0, 'INR'),
(2, 'Basic', 'paid', 499, 'INR'),
(3, 'Free', 'paid', 0, 'INR'),
(4, 'Basic', 'paid', 499, 'INR'),
(4, 'Premium', 'paid', 999, 'INR'),
(5, 'Free', 'paid', 0, 'INR'),
(5, 'Basic', 'pending', 499, 'INR');

-- Insert sample API keys (for future cybersecurity API integrations)
INSERT INTO api_keys (service_name, api_key, endpoint_url, is_active) VALUES
('VulnScanner', 'vs_api_key_12345', 'https://api.vulnscanner.com/v1', TRUE),
('SSLChecker', 'ssl_api_key_67890', 'https://api.sslchecker.com/v2', TRUE),
('DarkWebMonitor', 'dwm_api_key_abcde', 'https://api.darkwebmonitor.com/v1', FALSE),
('PenetrationTest', 'pt_api_key_fghij', 'https://api.pentest.com/v3', TRUE);