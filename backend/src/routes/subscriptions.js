const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

// Get available subscription plans
router.get('/plans', async (req, res) => {
  try {
    const plans = [
      {
        name: 'Free',
        price: '₹0',
        features: ['Add 1 website', 'Basic scan', 'Limited reports']
      },
      {
        name: 'Basic',
        price: '₹499/month',
        features: ['Add up to 5 websites', 'Weekly scans', 'Detailed reports']
      },
      {
        name: 'Premium',
        price: '₹999/month',
        features: ['Unlimited websites', 'Real-time scans', 'Priority support']
      }
    ];

    res.json({ plans });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
});

// Update user subscription
router.put('/update', authenticateToken, async (req, res) => {
  try {
    const { planName } = req.body;

    if (!['Free', 'Basic', 'Premium'].includes(planName)) {
      return res.status(400).json({ error: 'Invalid plan name' });
    }

    // Update user's subscription plan
    await db.execute(
      'UPDATE users SET subscription_plan = ? WHERE id = ?',
      [planName, req.user.userId]
    );

    // Add to subscription history
    const amount = planName === 'Free' ? 0 : planName === 'Basic' ? 499 : 999;
    await db.execute(
      'INSERT INTO subscription_history (user_id, plan_name, payment_status, amount, currency) VALUES (?, ?, ?, ?, ?)',
      [req.user.userId, planName, 'paid', amount, 'INR']
    );

    res.json({ message: 'Subscription updated successfully' });
  } catch (error) {
    console.error('Update subscription error:', error);
    res.status(500).json({ error: 'Failed to update subscription' });
  }
});

module.exports = router;