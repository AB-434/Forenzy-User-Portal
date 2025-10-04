-- Insert security services data
USE forenzy_db;

-- Clear existing data
DELETE FROM security_services;

-- Insert services with proper JSON data
INSERT INTO security_services (service_name, service_type, description, features, plan_access) VALUES
('Website Vulnerability Scanner', 'Security Testing', 'Comprehensive security scanning to identify vulnerabilities in your web applications', '["OWASP Top 10 Detection", "SQL Injection Tests", "XSS Vulnerability Checks"]', '["Free", "Basic", "Premium"]'),

('Breach Attack Simulation', 'Penetration Testing', 'Simulated cyber attacks to test your security defenses and response capabilities', '["Phishing Simulations", "Network Penetration", "Social Engineering Tests"]', '["Basic", "Premium"]'),

('SSL Scanning', 'Certificate Management', 'Monitor and validate SSL certificates across all your domains and subdomains', '["Certificate Expiry Alerts", "SSL Configuration Checks", "Compliance Monitoring"]', '["Basic", "Premium"]'),

('Dark Web Monitoring', 'Threat Intelligence', 'Monitor dark web channels for stolen credentials and data breaches', '["Credential Monitoring", "Data Breach Alerts", "Underground Forum Tracking"]', '["Premium"]'),

('External Surface Scanning', 'Asset Discovery', 'Discover and monitor all external assets from your main domain to subdomains', '["Subdomain Discovery", "Port Scanning", "Service Enumeration"]', '["Premium"]'),

('Uptime Monitoring', 'Performance', '24/7 monitoring of your website availability and performance metrics', '["Global Monitoring", "Performance Metrics", "Downtime Alerts"]', '["Premium"]'),

('Brand Protection', 'Brand Security', 'Protect your brand from domain squatting, typosquatting, and impersonation', '["Domain Monitoring", "Trademark Protection", "Phishing Site Detection"]', '["Premium"]');

-- Verify the data
SELECT id, service_name, service_type, plan_access FROM security_services;