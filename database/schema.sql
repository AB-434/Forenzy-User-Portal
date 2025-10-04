-- Forenzy Cybersecurity Platform Database Schema
-- MySQL Database Schema for complete backend integration

CREATE DATABASE IF NOT EXISTS forenzy_db;
USE forenzy_db;

-- Users table for authentication and user management
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    company_name VARCHAR(100) NOT NULL,
    subscription_plan ENUM('Free', 'Basic', 'Premium') DEFAULT 'Free',
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Domains table for user's websites
CREATE TABLE domains (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    domain_name VARCHAR(255) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_method ENUM('TXT', 'HTML', 'META') NULL,
    verification_token VARCHAR(255) NULL,
    verification_file_name VARCHAR(255) NULL,
    verification_meta_content VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_domain (user_id, domain_name)
);

-- Security services available in the platform
CREATE TABLE security_services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    service_name VARCHAR(100) NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    icon_name VARCHAR(50) NOT NULL,
    plan_access JSON NOT NULL, -- {"Free": false, "Basic": true, "Premium": true}
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Domain services mapping (which services are selected for each domain)
CREATE TABLE domain_services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    domain_id INT NOT NULL,
    service_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    configuration JSON NULL, -- Store service-specific configuration
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES security_services(id) ON DELETE CASCADE,
    UNIQUE KEY unique_domain_service (domain_id, service_id)
);

-- Scan jobs table for tracking security scans
CREATE TABLE scan_jobs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    domain_id INT NOT NULL,
    service_id INT NOT NULL,
    status ENUM('pending', 'running', 'completed', 'failed') DEFAULT 'pending',
    scan_type VARCHAR(50) NOT NULL,
    started_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    error_message TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES security_services(id) ON DELETE CASCADE
);

-- Scan results table for storing security scan findings
CREATE TABLE scan_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    scan_job_id INT NOT NULL,
    vulnerability_type VARCHAR(100) NOT NULL,
    severity ENUM('Low', 'Medium', 'High', 'Critical') NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    affected_url VARCHAR(500) NULL,
    recommendation TEXT NULL,
    cvss_score DECIMAL(3,1) NULL,
    cve_id VARCHAR(20) NULL,
    is_false_positive BOOLEAN DEFAULT FALSE,
    status ENUM('open', 'fixed', 'ignored') DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (scan_job_id) REFERENCES scan_jobs(id) ON DELETE CASCADE
);

-- Reports table for generated security reports
CREATE TABLE reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    domain_id INT NOT NULL,
    report_type ENUM('vulnerability', 'compliance', 'summary') NOT NULL,
    title VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NULL,
    file_size INT NULL,
    total_vulnerabilities INT DEFAULT 0,
    critical_count INT DEFAULT 0,
    high_count INT DEFAULT 0,
    medium_count INT DEFAULT 0,
    low_count INT DEFAULT 0,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE
);

-- User sessions table for authentication management
CREATE TABLE user_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Notifications table for user alerts
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    type ENUM('scan_complete', 'vulnerability_found', 'domain_verified', 'subscription_expired') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    related_domain_id INT NULL,
    related_scan_id INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_domain_id) REFERENCES domains(id) ON DELETE SET NULL,
    FOREIGN KEY (related_scan_id) REFERENCES scan_jobs(id) ON DELETE SET NULL
);

-- Subscription history table
CREATE TABLE subscription_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    plan_name ENUM('Free', 'Basic', 'Premium') NOT NULL,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP NULL,
    payment_status ENUM('pending', 'paid', 'failed', 'cancelled') DEFAULT 'pending',
    amount DECIMAL(10,2) NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- API keys table for external service integrations
CREATE TABLE api_keys (
    id INT PRIMARY KEY AUTO_INCREMENT,
    service_name VARCHAR(50) NOT NULL,
    api_key VARCHAR(255) NOT NULL,
    api_secret VARCHAR(255) NULL,
    endpoint_url VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default security services
INSERT INTO security_services (service_name, service_type, description, icon_name, plan_access) VALUES
('Website Vulnerability Scanner', 'Security Testing', 'Comprehensive security scanning to identify vulnerabilities in your web applications', 'LuShield', '{"Free": true, "Basic": true, "Premium": true}'),
('Breach Attack Simulation', 'Penetration Testing', 'Simulated cyber attacks to test your security defenses and response capabilities', 'SlEnergy', '{"Free": false, "Basic": true, "Premium": true}'),
('SSL Scanning', 'Certificate Management', 'Monitor and validate SSL certificates across all your domains and subdomains', 'FiLock', '{"Free": false, "Basic": true, "Premium": true}'),
('Dark Web Monitoring', 'Threat Intelligence', 'Monitor dark web channels for stolen credentials and data breaches', 'IoEyeOutline', '{"Free": false, "Basic": false, "Premium": true}'),
('External Surface Scanning', 'Asset Discovery', 'Discover and monitor all external assets from your main domain to subdomains', 'FiGlobe', '{"Free": false, "Basic": false, "Premium": true}'),
('Uptime Monitoring', 'Performance', '24/7 monitoring of your website availability and performance metrics', 'TbWaveSawTool', '{"Free": false, "Basic": false, "Premium": true}'),
('Brand Protection', 'Brand Security', 'Protect your brand from domain squatting, typosquatting, and impersonation', 'FiGlobe', '{"Free": false, "Basic": false, "Premium": true}');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_domains_user_id ON domains(user_id);
CREATE INDEX idx_domains_verified ON domains(is_verified);
CREATE INDEX idx_scan_jobs_domain_service ON scan_jobs(domain_id, service_id);
CREATE INDEX idx_scan_jobs_status ON scan_jobs(status);
CREATE INDEX idx_scan_results_scan_job ON scan_results(scan_job_id);
CREATE INDEX idx_scan_results_severity ON scan_results(severity);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read);
CREATE INDEX idx_user_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_user_sessions_user_active ON user_sessions(user_id, is_active);