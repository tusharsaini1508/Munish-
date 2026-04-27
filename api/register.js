const db = require('./db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    await db.init();
    const { name, email, password, phone = '', role = 'executive', dept = '' } = req.body || {};
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing required fields' });

    // check if email exists
    const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rowCount > 0) return res.status(409).json({ error: 'Email already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const id = uuidv4();
    const avatar = String(name).split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    const color = '#'+Math.floor(Math.random()*16777215).toString(16);
    const status = 'pending';

    const q = `INSERT INTO users (id, name, email, password, phone, role, dept, status, avatar, color)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
               RETURNING id, name, email, role, dept, phone, status, avatar, color, created_at`;
    const result = await db.query(q, [id, name, email, hashed, phone, role, dept, status, avatar, color]);
    const user = result.rows[0];
    return res.status(201).json({ ok: true, user });
  } catch (err) {
    console.error('[register] error', err && err.stack || err);
    return res.status(500).json({ error: 'Server error' });
  }
};
