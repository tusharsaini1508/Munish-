const db = require('./db');
const { getAuthUser } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const authUser = await getAuthUser(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });
    if (authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    await db.init();
    const r = await db.query(`SELECT id, name, email, role, dept, phone, status, avatar, color, created_at FROM users WHERE status = 'pending' ORDER BY created_at ASC`);
    return res.status(200).json({ ok: true, users: r.rows });
  } catch (err) {
    console.error('[pending-users] error', err && err.stack || err);
    return res.status(500).json({ error: 'Server error' });
  }
};
