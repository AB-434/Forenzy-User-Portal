const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

// Get all available services with user's plan access
router.get('/', authenticateToken, async (req, res) => {
  try {
    // Get user's subscription plan
    const [users] = await db.execute(
      'SELECT subscription_plan FROM users WHERE id = ?',
      [req.user.userId]
    );

    const userPlan = users[0]?.subscription_plan || 'Free';

    // Get all services
    const [services] = await db.execute(
      'SELECT * FROM security_services ORDER BY id'
    );

    // Add access control based on plan
    const servicesWithAccess = services.map(service => {
      // Handle plan access - fallback to basic plan structure
      let planAccess;
      try {
        planAccess = typeof service.plan_access === 'string' ? JSON.parse(service.plan_access) : service.plan_access;
      } catch {
        planAccess = userPlan === 'Free' ? ['Free'] : userPlan === 'Basic' ? ['Free', 'Basic'] : ['Free', 'Basic', 'Premium'];
      }
      
      // Handle features - fallback to empty array
      let features;
      try {
        features = typeof service.features === 'string' ? JSON.parse(service.features) : service.features;
      } catch {
        features = [];
      }
      
      return {
        id: service.id,
        service: service.service_name || 'Unknown Service',
        testing: service.service_type || 'Security Testing',
        desc: service.description || 'Security service description',
        features: Array.isArray(features) ? features : [],
        hasAccess: Array.isArray(planAccess) ? planAccess.includes(userPlan) : true,
        selected: false
      };
    });

    res.json({ services: servicesWithAccess });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Get services for a specific domain
router.get('/domain/:domainId', authenticateToken, async (req, res) => {
  try {
    const domainId = req.params.domainId;

    const [domainServices] = await db.execute(
      'SELECT service_id FROM domain_services WHERE domain_id = ?',
      [domainId]
    );

    const serviceIds = domainServices.map(ds => ds.service_id);
    res.json({ serviceIds });
  } catch (error) {
    console.error('Get domain services error:', error);
    res.status(500).json({ error: 'Failed to fetch domain services' });
  }
});

// Update services for a domain
router.put('/domain/:domainId', authenticateToken, async (req, res) => {
  try {
    const domainId = req.params.domainId;
    const { serviceIds } = req.body;

    // Verify domain belongs to user
    const [domain] = await db.execute(
      'SELECT id FROM domains WHERE id = ? AND user_id = ?',
      [domainId, req.user.userId]
    );

    if (domain.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    // Delete existing services for this domain
    await db.execute('DELETE FROM domain_services WHERE domain_id = ?', [domainId]);

    // Insert new services
    if (serviceIds && serviceIds.length > 0) {
      const values = serviceIds.map(serviceId => [domainId, serviceId, '{}']);
      const placeholders = values.map(() => '(?, ?, ?)').join(', ');
      
      await db.execute(
        `INSERT INTO domain_services (domain_id, service_id, configuration) VALUES ${placeholders}`,
        values.flat()
      );
    }

    res.json({ message: 'Domain services updated successfully' });
  } catch (error) {
    console.error('Update domain services error:', error);
    res.status(500).json({ error: 'Failed to update domain services' });
  }
});

module.exports = router;