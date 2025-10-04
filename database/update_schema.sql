-- Add verification status and service configuration fields
ALTER TABLE domains 
ADD COLUMN IF NOT EXISTS verification_status ENUM('pending', 'verified', 'failed') DEFAULT 'pending';

ALTER TABLE domain_services 
ADD COLUMN IF NOT EXISTS configuration JSON DEFAULT NULL,
ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive', 'pending') DEFAULT 'active';