const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

const register = async (req, res) => {
  try {
    const { firstName, lastName, email, company, password } = req.body;
    
    console.log('Registration attempt:', { firstName, lastName, email, company });

    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const [result] = await db.execute(
      'INSERT INTO users (first_name, last_name, email, password_hash, company_name) VALUES (?, ?, ?, ?, ?)',
      [firstName, lastName, email, hashedPassword, company]
    );

    const token = jwt.sign({ userId: result.insertId }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });

    await db.execute(
      'INSERT INTO user_sessions (user_id, session_token, expires_at, ip_address) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY), ?)',
      [result.insertId, token, req.ip]
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertId,
        firstName,
        lastName,
        email,
        company,
        subscriptionPlan: 'Free'
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed: ' + error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Login attempt:', { email });

    const [users] = await db.execute(
      'SELECT id, first_name, last_name, email, password_hash, company_name, subscription_plan FROM users WHERE email = ? AND is_active = TRUE',
      [email]
    );

    if (users.length === 0) {
      console.log('User not found:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      console.log('Invalid password for:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });

    await db.execute(
      'INSERT INTO user_sessions (user_id, session_token, expires_at, ip_address) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY), ?)',
      [user.id, token, req.ip]
    );

    console.log('Login successful for:', email);
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        company: user.company_name,
        subscriptionPlan: user.subscription_plan
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed: ' + error.message });
  }
};

const logout = async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
      await db.execute(
        'UPDATE user_sessions SET is_active = FALSE WHERE session_token = ?',
        [token]
      );
    }

    res.json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
};

module.exports = { register, login, logout };