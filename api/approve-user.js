const db = require('./db');
const { getAuthUser } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const authUser = await getAuthUser(req);
    if (!authUser) return res.status(401).json({ error: 'Unauthorized' });
    if (authUser.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });

    const { id, action } = req.body || {};
    if (!id) return res.status(400).json({ error: 'Missing id' });
    const newStatus = action === 'reject' ? 'rejected' : 'active';

    await db.init();
    const r = await db.query('UPDATE users SET status = $1 WHERE id = $2 RETURNING id, name, email, role, dept, phone, status, avatar, color, created_at', [newStatus, id]);
    if (r.rowCount === 0) return res.status(404).json({ error: 'User not found' });
    return res.status(200).json({ ok: true, user: r.rows[0] });
  } catch (err) {
    console.error('[approve-user] error', err && err.stack || err);
    return res.status(500).json({ error: 'Server error' });
  }
};
