const db = require('../config/database');

const getReports = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Try to get domains with reports, fallback to demo data if table doesn't exist
    try {
      const [reports] = await db.execute(`
        SELECT 
          d.id as domain_id,
          d.domain_name,
          d.is_verified,
          COUNT(sr.id) as report_count,
          MAX(sr.scan_completed_at) as last_scan,
          SUM(sr.total_vulnerabilities) as total_vulnerabilities,
          SUM(sr.critical_count + sr.high_count) as high_risk_vulns
        FROM domains d
        LEFT JOIN security_reports sr ON d.id = sr.domain_id AND sr.status = 'completed'
        WHERE d.user_id = ?
        GROUP BY d.id, d.domain_name, d.is_verified
        ORDER BY last_scan DESC, d.created_at DESC
      `, [userId]);
      
      const domainReports = reports.map((r, index) => {
        const hasRealData = parseInt(r.report_count) > 0;
        const hasDemoData = !hasRealData && r.is_verified && index === 0;
        
        return {
          id: r.domain_id,
          domain: r.domain_name,
          verified: r.is_verified,
          scanCount: hasRealData ? parseInt(r.report_count) : (hasDemoData ? 1 : 0),
          lastScan: r.last_scan || (hasDemoData ? new Date().toISOString() : null),
          vulnerabilities: hasRealData ? parseInt(r.high_risk_vulns || 0) : (hasDemoData ? 5 : 0),
          status: hasRealData ? 'Reports Available' : (hasDemoData ? 'Demo Data Available' : (r.is_verified ? 'Service Unavailable' : 'Pending Setup')),
          isDemo: hasDemoData && !hasRealData
        };
      });
      
      return res.json({ reports: domainReports });
    } catch (dbError) {
      // If security_reports table doesn't exist, fallback to demo data
      if (dbError.code === 'ER_NO_SUCH_TABLE') {
        const [domains] = await db.execute(
          'SELECT id, domain_name, is_verified, created_at FROM domains WHERE user_id = ? ORDER BY created_at DESC',
          [userId]
        );
        
        const domainReports = domains.map((d, index) => {
          const hasDemoData = d.is_verified && index === 0;
          
          return {
            id: d.id,
            domain: d.domain_name,
            verified: d.is_verified,
            scanCount: hasDemoData ? 1 : 0,
            lastScan: hasDemoData ? new Date().toISOString() : null,
            vulnerabilities: hasDemoData ? 5 : 0,
            status: hasDemoData ? 'Demo Data Available' : (d.is_verified ? 'Service Unavailable' : 'Pending Setup'),
            isDemo: hasDemoData
          };
        });
        
        return res.json({ reports: domainReports });
      }
      throw dbError;
    }
  } catch (error) {
    console.error('Reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
};

const getDomainReport = async (req, res) => {
  try {
    const { domainId } = req.params;
    const { page = 1, limit = 4 } = req.query;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Verify domain belongs to user
    const [domainCheck] = await db.execute(
      'SELECT domain_name, is_verified FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (domainCheck.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    const domain = domainCheck[0];
    
    // Always return demo data for now (same for all domains)
    const mockResults = [
      {
        id: 1,
        vulnerability_type: 'SQL Injection',
        severity: 'high',
        title: 'SQL Injection in Login Form',
        description: 'Potential SQL injection vulnerability detected in user authentication',
        affected_url: '/login',
        recommendation: 'Use parameterized queries and input validation',
        cvss_score: 8.1
      },
      {
        id: 2,
        vulnerability_type: 'XSS',
        severity: 'medium',
        title: 'Cross-Site Scripting',
        description: 'Reflected XSS vulnerability in search functionality',
        affected_url: '/search',
        recommendation: 'Implement proper input sanitization and output encoding',
        cvss_score: 6.1
      },
      {
        id: 3,
        vulnerability_type: 'SSL Certificate',
        severity: 'medium',
        title: 'SSL Certificate Expiry',
        description: 'SSL certificate expires in 45 days',
        affected_url: '/',
        recommendation: 'Renew SSL certificate before expiration',
        cvss_score: 5.3
      },
      {
        id: 4,
        vulnerability_type: 'Security Headers',
        severity: 'low',
        title: 'Missing Security Headers',
        description: 'Missing X-Frame-Options and CSP headers',
        affected_url: '/',
        recommendation: 'Add security headers to prevent clickjacking',
        cvss_score: 3.1
      },
      {
        id: 5,
        vulnerability_type: 'Weak Password Policy',
        severity: 'medium',
        title: 'Insufficient Password Requirements',
        description: 'Password policy allows weak passwords',
        affected_url: '/register',
        recommendation: 'Implement stronger password requirements',
        cvss_score: 5.8
      },
      {
        id: 6,
        vulnerability_type: 'Directory Traversal',
        severity: 'high',
        title: 'Path Traversal Vulnerability',
        description: 'Directory traversal vulnerability in file upload',
        affected_url: '/upload',
        recommendation: 'Validate and sanitize file paths',
        cvss_score: 7.5
      },
      {
        id: 7,
        vulnerability_type: 'CSRF',
        severity: 'medium',
        title: 'Cross-Site Request Forgery',
        description: 'Missing CSRF protection on sensitive operations',
        affected_url: '/profile/update',
        recommendation: 'Implement CSRF tokens for state-changing operations',
        cvss_score: 6.8
      }
    ];

    // Paginate demo results (4 per page)
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const paginatedResults = mockResults.slice(offset, offset + parseInt(limit));

    res.json({
      domain: domain.domain_name,
      results: paginatedResults,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: mockResults.length,
        totalPages: Math.ceil(mockResults.length / parseInt(limit))
      },
      isDemo: true,
      note: 'This is demonstration data. Real security scan results will be available once the security API is integrated.'
    });
  } catch (error) {
    console.error('Domain report error:', error);
    res.status(500).json({ error: 'Failed to fetch domain report' });
  }
};

const deleteReport = async (req, res) => {
  try {
    const { domainId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    // Delete the domain (this will cascade delete related data)
    const [result] = await db.execute(
      'DELETE FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    res.json({ message: 'Domain and reports deleted successfully' });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({ error: 'Failed to delete report' });
  }
};

module.exports = {
  getReports,
  getDomainReport,
  deleteReport
};