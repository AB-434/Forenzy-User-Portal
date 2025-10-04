-- Update domain_services table to include configuration and status
ALTER TABLE domain_services 
ADD COLUMN IF NOT EXISTS configuration JSON DEFAULT NULL,
ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive', 'pending') DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Ensure domains table has verification fields
ALTER TABLE domains 
ADD COLUMN IF NOT EXISTS verification_method ENUM('TXT', 'HTML', 'META') DEFAULT NULL,
ADD COLUMN IF NOT EXISTS verification_status ENUM('pending', 'verified', 'failed') DEFAULT 'pending';

-- Update existing domains to have proper verification status
UPDATE domains SET verification_status = 'verified' WHERE is_verified = TRUE;
UPDATE domains SET verification_status = 'pending' WHERE is_verified = FALSE;