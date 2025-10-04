const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if session is still active
    const [sessions] = await db.execute(
      'SELECT user_id FROM user_sessions WHERE session_token = ? AND is_active = TRUE AND expires_at > NOW()',
      [token]
    );

    if (sessions.length === 0) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // Ensure userId is properly set
    const userId = decoded.userId || sessions[0].user_id;
    req.user = {
      id: userId,
      userId: userId
    };
    
    console.log('Authenticated user:', req.user); // Debug log
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(403).json({ error: 'Invalid token' });
  }
};

module.exports = { authenticateToken };