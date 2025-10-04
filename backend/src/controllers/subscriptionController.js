const db = require('../config/database');

const getPlans = async (req, res) => {
  try {
    const plans = [
      {
        name: "Free",
        price: "₹0",
        features: ["Add 1 website", "Basic scan", "Limited reports"],
        limits: { domains: 1, scans: 5 }
      },
      {
        name: "Basic",
        price: "₹499/month",
        features: ["Add up to 5 websites", "Weekly scans", "Detailed reports"],
        limits: { domains: 5, scans: 50 }
      },
      {
        name: "Premium",
        price: "₹999/month",
        features: ["Unlimited websites", "Real-time scans", "Priority support"],
        limits: { domains: -1, scans: -1 }
      }
    ];

    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
};

const updateSubscription = async (req, res) => {
  try {
    const { planName } = req.body;
    const userId = req.user.id;

    const validPlans = ['Free', 'Basic', 'Premium'];
    if (!validPlans.includes(planName)) {
      return res.status(400).json({ error: 'Invalid plan name' });
    }

    // End current subscription
    await db.execute(
      'UPDATE subscription_history SET ended_at = NOW() WHERE user_id = ? AND ended_at IS NULL',
      [userId]
    );

    // Create new subscription record
    const amount = planName === 'Basic' ? 499 : planName === 'Premium' ? 999 : 0;
    await db.execute(
      'INSERT INTO subscription_history (user_id, plan_name, payment_status, amount) VALUES (?, ?, ?, ?)',
      [userId, planName, planName === 'Free' ? 'paid' : 'pending', amount]
    );

    // Update user's current plan
    await db.execute(
      'UPDATE users SET subscription_plan = ? WHERE id = ?',
      [planName, userId]
    );

    res.json({ 
      message: 'Subscription updated successfully',
      plan: planName
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update subscription' });
  }
};

const getSubscriptionHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const [history] = await db.execute(
      'SELECT plan_name, started_at, ended_at, payment_status, amount FROM subscription_history WHERE user_id = ? ORDER BY started_at DESC',
      [userId]
    );

    res.json({ history });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch subscription history' });
  }
};

module.exports = {
  getPlans,
  updateSubscription,
  getSubscriptionHistory
};