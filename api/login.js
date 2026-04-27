const db = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    await db.init();
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });

    const rows = await db.query('SELECT id, name, email, password, role, dept, phone, status, avatar, color, created_at FROM users WHERE email = $1', [email]);
    if (rows.rowCount === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = rows.rows[0];
    if (user.status !== 'active') return res.status(403).json({ error: 'Account not approved yet' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const payload = { sub: user.id, email: user.email, role: user.role };
    const secret = process.env.JWT_SECRET || 'dev_secret_change_in_vercel';
    const token = jwt.sign(payload, secret, { expiresIn: '7d' });

    // remove password before returning
    delete user.password;
    return res.status(200).json({ ok: true, token, user });
  } catch (err) {
    console.error('[login] error', err && err.stack || err);
    return res.status(500).json({ error: 'Server error' });
  }
};
