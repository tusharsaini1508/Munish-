const db = require('./db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { getAuthUser } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const authUser = await getAuthUser(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });
    if (authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const body = req.body || {};
    const name = (body.name || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    let password = body.password || '';
    const phone = body.phone || '';
    const role = body.role || 'executive';
    const dept = body.dept || '';
    const status = body.status || 'pending';
    const avatar = body.avatar || (name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2));
    const color = body.color || ('#'+Math.floor(Math.random()*16777215).toString(16));

    if (!name || !email) return res.status(400).json({ error: 'Missing required fields' });

    await db.init();
    const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rowCount > 0) return res.status(409).json({ error: 'Email already exists' });

    if (!password) password = Math.random().toString(36).slice(2,10) + 'A1!';
    const hashed = await bcrypt.hash(password, 10);
    const id = body.id || uuidv4();

    const q = `INSERT INTO users (id, name, email, password, phone, role, dept, status, avatar, color)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
               RETURNING id, name, email, role, dept, phone, status, avatar, color, created_at`;
    const r = await db.query(q, [id, name, email, hashed, phone, role, dept, status, avatar, color]);
    return res.status(201).json({ ok: true, user: r.rows[0] });
  } catch (err) {
    console.error('[import-user] error', err && err.stack || err);
    return res.status(500).json({ error: 'Server error' });
  }
};
