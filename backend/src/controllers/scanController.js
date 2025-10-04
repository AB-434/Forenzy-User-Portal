const db = require('../config/database');

const initiateScan = async (req, res) => {
  try {
    const { domainId, serviceIds } = req.body;
    const userId = req.user.id;

    // Verify domain belongs to user
    const [domainCheck] = await db.execute(
      'SELECT domain_name, is_verified FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (domainCheck.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    if (!domainCheck[0].is_verified) {
      return res.status(400).json({ error: 'Domain must be verified before scanning' });
    }

    // Check if API keys are configured
    const apiKeysConfigured = process.env.SECURITY_API_KEY && process.env.VULNERABILITY_API_KEY;
    
    if (!apiKeysConfigured) {
      return res.status(503).json({ 
        error: 'Security scanning services are temporarily unavailable',
        message: 'Our security scanning services are currently being updated. Please try again later.',
        code: 'SERVICE_UNAVAILABLE'
      });
    }

    // Create scan job record
    const [scanResult] = await db.execute(
      'INSERT INTO scan_jobs (user_id, domain_id, status, service_ids) VALUES (?, ?, "pending", ?)',
      [userId, domainId, JSON.stringify(serviceIds)]
    );

    // In production, this would trigger actual security scans
    // For now, we'll simulate the scan initiation
    res.json({
      message: 'Security scan initiated successfully',
      scanId: scanResult.insertId,
      status: 'pending',
      estimatedTime: '5-10 minutes'
    });

  } catch (error) {
    console.error('Scan initiation error:', error);
    res.status(500).json({ error: 'Failed to initiate security scan' });
  }
};

const getScanStatus = async (req, res) => {
  try {
    const { scanId } = req.params;
    const userId = req.user.id;

    const [scans] = await db.execute(
      'SELECT * FROM scan_jobs WHERE id = ? AND user_id = ?',
      [scanId, userId]
    );

    if (scans.length === 0) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    res.json({
      scanId: scans[0].id,
      status: scans[0].status,
      progress: scans[0].progress || 0,
      createdAt: scans[0].created_at,
      completedAt: scans[0].completed_at
    });

  } catch (error) {
    console.error('Get scan status error:', error);
    res.status(500).json({ error: 'Failed to get scan status' });
  }
};

const getServiceStatus = async (req, res) => {
  try {
    // Check if security services are available
    const apiKeysConfigured = process.env.SECURITY_API_KEY && process.env.VULNERABILITY_API_KEY;
    
    res.json({
      available: apiKeysConfigured,
      message: apiKeysConfigured 
        ? 'Security services are operational' 
        : 'Security services are temporarily unavailable',
      services: {
        vulnerabilityScanning: !!process.env.VULNERABILITY_API_KEY,
        securityTesting: !!process.env.SECURITY_API_KEY,
        sslScanning: true, // Always available
        uptimeMonitoring: true // Always available
      }
    });

  } catch (error) {
    console.error('Service status error:', error);
    res.status(500).json({ error: 'Failed to check service status' });
  }
};

module.exports = {
  initiateScan,
  getScanStatus,
  getServiceStatus
};