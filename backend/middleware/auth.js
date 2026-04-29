const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// Demo admin user injected when demo_token is used
const DEMO_ADMIN = { id: 0, name: 'Admin', email: 'admin@vavh.studio', role: 'admin' };

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Authentication required' });

    // Allow demo mode bypass
    if (token === 'demo_token') {
      req.user = DEMO_ADMIN;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'vavh_secret_2024');
    const [rows] = await pool.execute('SELECT id, name, email, role FROM users WHERE id = ?', [decoded.id]);
    if (!rows.length) return res.status(401).json({ error: 'User not found' });

    req.user = rows[0];
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const adminAuth = async (req, res, next) => {
  await auth(req, res, () => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    next();
  });
};

module.exports = { auth, adminAuth };

