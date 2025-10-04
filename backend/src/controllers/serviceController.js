const db = require('../config/database');

const getServices = async (req, res) => {
  try {
    const [services] = await db.execute(
      'SELECT id, service_name, service_type, description, icon_name, plan_access FROM security_services WHERE is_active = TRUE ORDER BY id'
    );

    const userPlan = req.user.subscription_plan;

    const servicesWithAccess = services.map(service => {
      const planAccess = service.plan_access ? JSON.parse(service.plan_access) : { Free: true, Basic: true, Premium: true };
      const features = getServiceFeatures(service.service_type);
      
      return {
        id: service.id,
        service: service.service_name,
        testing: service.service_type,
        desc: service.description,
        icon: service.icon_name || service.service_type,
        features: features,
        hasAccess: planAccess[userPlan] || false,
        selected: false
      };
    });
    
    function getServiceFeatures(serviceType) {
      const featureMap = {
        'Security Testing': ['OWASP Top 10 Detection', 'SQL Injection Tests', 'XSS Vulnerability Checks'],
        'Penetration Testing': ['Phishing Simulations', 'Network Penetration', 'Social Engineering Tests'],
        'Certificate Management': ['Certificate Expiry Alerts', 'SSL Configuration Checks', 'Compliance Monitoring'],
        'Threat Intelligence': ['Credential Monitoring', 'Data Breach Alerts', 'Underground Forum Tracking'],
        'Asset Discovery': ['Subdomain Discovery', 'Port Scanning', 'Service Enumeration'],
        'Performance': ['Global Monitoring', 'Performance Metrics', 'Downtime Alerts'],
        'Brand Security': ['Domain Monitoring', 'Trademark Protection', 'Phishing Site Detection']
      };
      return featureMap[serviceType] || [`${serviceType} capabilities`, 'Real-time monitoring', 'Detailed reporting'];
    }

    res.json({ services: servicesWithAccess });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
};

const getDomainServices = async (req, res) => {
  try {
    const { domainId } = req.params;
    const userId = req.user.id;

    const [domainCheck] = await db.execute(
      'SELECT id FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (domainCheck.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    const [services] = await db.execute(`
      SELECT 
        ds.service_id, 
        ss.service_name, 
        ss.service_type,
        ds.is_active, 
        ds.configuration,
        ds.status,
        ds.created_at,
        ds.updated_at
      FROM domain_services ds
      JOIN security_services ss ON ds.service_id = ss.id
      WHERE ds.domain_id = ? AND ds.is_active = TRUE
    `, [domainId]);

    res.json({
      domainId: parseInt(domainId),
      services: services.map(s => ({
        serviceId: s.service_id,
        serviceName: s.service_name,
        serviceType: s.service_type,
        isActive: s.is_active,
        status: s.status,
        configuration: s.configuration ? JSON.parse(s.configuration) : {},
        createdAt: s.created_at,
        updatedAt: s.updated_at
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch domain services' });
  }
};

const updateDomainServices = async (req, res) => {
  try {
    const { domainId } = req.params;
    const { serviceIds, configuration } = req.body;
    const userId = req.user.id;

    const [domainCheck] = await db.execute(
      'SELECT id FROM domains WHERE id = ? AND user_id = ?',
      [domainId, userId]
    );

    if (domainCheck.length === 0) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    // Remove existing services
    await db.execute(
      'DELETE FROM domain_services WHERE domain_id = ?',
      [domainId]
    );

    // Add new services with configuration
    if (serviceIds && serviceIds.length > 0) {
      for (const serviceId of serviceIds) {
        const serviceConfig = configuration && configuration[serviceId] ? configuration[serviceId] : {};
        await db.execute(
          'INSERT INTO domain_services (domain_id, service_id, configuration, status) VALUES (?, ?, ?, "active")',
          [domainId, serviceId, JSON.stringify(serviceConfig)]
        );
      }
    }

    res.json({ 
      message: 'Domain services updated successfully',
      servicesCount: serviceIds ? serviceIds.length : 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update domain services' });
  }
};

module.exports = {
  getServices,
  getDomainServices,
  updateDomainServices
};