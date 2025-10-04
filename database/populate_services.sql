-- Insert security services if they don't exist
INSERT IGNORE INTO security_services (service_name, service_type, description, icon_name, plan_access, is_active) VALUES
('Website Vulnerability Scanner', 'Security Testing', 'Comprehensive security scanning to identify vulnerabilities in your web applications', 'Security Testing', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Breach Attack Simulation', 'Penetration Testing', 'Simulated cyber attacks to test your security defenses and response capabilities', 'Penetration Testing', '{"Free": false, "Basic": true, "Premium": true}', TRUE),
('SSL Scanning', 'Certificate Management', 'Monitor and validate SSL certificates across all your domains and subdomains', 'Certificate Management', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Dark Web Monitoring', 'Threat Intelligence', 'Monitor dark web channels for stolen credentials and data breaches', 'Threat Intelligence', '{"Free": false, "Basic": false, "Premium": true}', TRUE),
('External Surface Scanning', 'Asset Discovery', 'Discover and monitor all external assets from your main domain to subdomains', 'Asset Discovery', '{"Free": false, "Basic": true, "Premium": true}', TRUE),
('Uptime Monitoring', 'Performance', '24/7 monitoring of your website availability and performance metrics', 'Performance', '{"Free": true, "Basic": true, "Premium": true}', TRUE),
('Brand Protection', 'Brand Security', 'Protect your brand from domain squatting, typosquatting, and impersonation', 'Brand Security', '{"Free": false, "Basic": false, "Premium": true}', TRUE);