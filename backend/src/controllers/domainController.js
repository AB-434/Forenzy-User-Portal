const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');
const db = require('../config/database');

const addDomain = async (req, res) => {
  try {
    const { domain } = req.body;
    const userId = req.user.id;

    const [existing] = await db.execute(
      'SELECT id FROM domains WHERE user_id = ? AND domain_name = ?',
      [userId, domain]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Domain already exists' });
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');

    const [result] = await db.execute(
      'INSERT INTO domains (user_id, domain_name, verification_token, verification_status) VALUES (?, ?, ?, "pending")',
      [userId, domain, verificationToken]
    );

    res.status(201).json({
      message: 'Domain added successfully',
      domain: {
        id: result.insertId,
        domain,
        verified: false,
        verificationStatus: 'pending',
        verificationToken,
        serviceCount: 0
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add domain' });
  }
};

const getDomains = async (req, res) => {
  try {
    const userId = req.user.id;

    const [domains] = await db.execute(`
      SELECT 
        d.id, 
        d.domain_name, 
        d.is_verified, 
        d.verification_method, 
        d.verification_status,
        d.created_at,
        COUNT(ds.service_id) as service_count
      FROM domains d
      LEFT JOIN domain_services ds ON d.id = ds.domain_id AND ds.is_active = TRUE
      WHERE d.user_id = ? 
      GROUP BY d.id
      ORDER BY d.created_at DESC
    `, [userId]);

    res.json({
      domains: domains.map(d => ({
        id: d.id,
        domain: d.domain_name,
        verified: d.is_verified,
        verificationMethod: d.verification_method,
        verificationStatus: d.verification_status,
        serviceCount: d.service_count,
        createdAt: d.created_at
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch domains' });
  }
};

const deleteDomain = async (req, res) => {
  try {
    const { domainId } = req.params;
    const userId = req.user.id;

    const [result] = await db.execute(
      'DELETE FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    res.json({ message: 'Domain deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete domain' });
  }
};

const getVerificationDetails = async (req, res) => {
  try {
    const { domainId } = req.params;
    const userId = req.user.id;

    const [domains] = await db.execute(
      'SELECT domain_name, verification_token FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (domains.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    const domain = domains[0];
    const token = domain.verification_token;

    res.json({
      domain: domain.domain_name,
      verification: {
        txt: {
          type: 'TXT',
          name: '@',
          value: `forenzy-verification=${token}`
        },
        html: {
          fileName: `forenzy-verification-${token}.html`,
          content: `forenzy-site-verification: ${token}`
        },
        meta: {
          tag: `<meta name="forenzy-site-verification" content="${token}" />`
        }
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get verification details' });
  }
};

const verifyDomain = async (req, res) => {
  try {
    const { domainId } = req.params;
    const { method } = req.body;
    const userId = req.user.id;

    // In production, implement actual verification logic here
    // For now, we'll simulate successful verification

    const [result] = await db.execute(
      'UPDATE domains SET is_verified = TRUE, verification_method = ?, verification_status = "verified" WHERE id = ? AND user_id = ?',
      [method, domainId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    res.json({ 
      message: 'Domain verified successfully',
      verification: {
        method: method,
        status: 'verified',
        verifiedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Domain verification failed' });
  }
};

module.exports = {
  addDomain,
  getDomains,
  deleteDomain,
  getVerificationDetails,
  verifyDomain
};