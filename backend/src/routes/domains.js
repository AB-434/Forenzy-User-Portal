const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

// Get all domains for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [domains] = await db.execute(
      'SELECT id, domain_name, is_verified, verification_method, created_at FROM domains WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );

    // Get services for each domain
    const domainsWithServices = await Promise.all(
      domains.map(async (domain) => {
        const [services] = await db.execute(
          `SELECT ss.id, ss.service_name, ss.service_type 
           FROM domain_services ds 
           JOIN security_services ss ON ds.service_id = ss.id 
           WHERE ds.domain_id = ?`,
          [domain.id]
        );

        return {
          id: domain.id,
          domain: domain.domain_name,
          verified: domain.is_verified,
          verificationMethod: domain.verification_method,
          createdAt: domain.created_at,
          services: services.map(s => ({
            id: s.id,
            name: s.service_name,
            type: s.service_type
          }))
        };
      })
    );

    res.json({ domains: domainsWithServices });
  } catch (error) {
    console.error('Get domains error:', error);
    res.status(500).json({ error: 'Failed to fetch domains' });
  }
});

// Add new domain
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { domain } = req.body;
    
    if (!domain) {
      return res.status(400).json({ error: 'Domain is required' });
    }

    // Check if domain already exists for this user
    const [existing] = await db.execute(
      'SELECT id FROM domains WHERE user_id = ? AND domain_name = ?',
      [req.user.userId, domain]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Domain already exists' });
    }

    // Generate verification token
    const verificationToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

    // Insert domain
    const [result] = await db.execute(
      'INSERT INTO domains (user_id, domain_name, verification_token) VALUES (?, ?, ?)',
      [req.user.userId, domain, verificationToken]
    );

    res.status(201).json({
      message: 'Domain added successfully',
      domain: {
        id: result.insertId,
        domain: domain,
        verified: false,
        verificationToken: verificationToken
      }
    });
  } catch (error) {
    console.error('Add domain error:', error);
    res.status(500).json({ error: 'Failed to add domain' });
  }
});

// Delete domain
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const domainId = req.params.id;

    // Verify domain belongs to user
    const [domain] = await db.execute(
      'SELECT id FROM domains WHERE id = ? AND user_id = ?',
      [domainId, req.user.userId]
    );

    if (domain.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    // Delete domain services first (foreign key constraint)
    await db.execute('DELETE FROM domain_services WHERE domain_id = ?', [domainId]);
    
    // Delete domain
    await db.execute('DELETE FROM domains WHERE id = ?', [domainId]);

    res.json({ message: 'Domain deleted successfully' });
  } catch (error) {
    console.error('Delete domain error:', error);
    res.status(500).json({ error: 'Failed to delete domain' });
  }
});

// Get verification details
router.get('/:id/verification', authenticateToken, async (req, res) => {
  try {
    const domainId = req.params.id;

    const [domain] = await db.execute(
      'SELECT domain_name, verification_token FROM domains WHERE id = ? AND user_id = ?',
      [domainId, req.user.userId]
    );

    if (domain.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    const { domain_name, verification_token } = domain[0];

    res.json({
      verification: {
        txt: {
          name: `_forenzy-verification.${domain_name}`,
          value: verification_token
        },
        html: {
          filename: `forenzy-verification-${verification_token}.html`,
          content: `<html><head><title>Forenzy Verification</title></head><body>forenzy-verification: ${verification_token}</body></html>`
        },
        meta: {
          tag: `<meta name="forenzy-verification" content="${verification_token}" />`
        }
      }
    });
  } catch (error) {
    console.error('Get verification error:', error);
    res.status(500).json({ error: 'Failed to get verification details' });
  }
});

// Verify domain
router.post('/:id/verify', authenticateToken, async (req, res) => {
  try {
    const domainId = req.params.id;
    const { method } = req.body;

    // Verify domain belongs to user
    const [domain] = await db.execute(
      'SELECT id FROM domains WHERE id = ? AND user_id = ?',
      [domainId, req.user.userId]
    );

    if (domain.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    // Update domain as verified
    await db.execute(
      'UPDATE domains SET is_verified = TRUE, verification_method = ? WHERE id = ?',
      [method, domainId]
    );

    res.json({ message: 'Domain verified successfully' });
  } catch (error) {
    console.error('Verify domain error:', error);
    res.status(500).json({ error: 'Failed to verify domain' });
  }
});

module.exports = router;