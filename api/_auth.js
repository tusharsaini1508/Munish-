const jwt = require('jsonwebtoken');
const db = require('./db');

function getTokenFromHeader(req) {
  const auth = req.headers['authorization'] || req.headers['Authorization'] || '';
  if (!auth) return null;
  const parts = auth.split(' ');
  if (parts.length === 2 && /^Bearer$/i.test(parts[0])) return parts[1];
  return null;
}

async function getAuthUser(req) {
  const token = getTokenFromHeader(req);
  if (!token) return null;
  const secret = process.env.JWT_SECRET || 'dev_secret_change_in_vercel';
  try {
    const payload = jwt.verify(token, secret);
    if (!payload || !payload.sub) return null;
    // fetch user from DB
    await db.init();
    const r = await db.query('SELECT id,name,email,role,dept,phone,status,avatar,color,created_at FROM users WHERE id = $1', [payload.sub]);
    if (r.rowCount === 0) return null;
    return r.rows[0];
  } catch (err) {
    return null;
  }
}

module.exports = { getAuthUser };
