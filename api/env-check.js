const db = require('./db');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const info = {
    databaseUrlPresent: !!process.env.DATABASE_URL,
    jwtSecretPresent: !!process.env.JWT_SECRET,
    dbSslEnv: process.env.DB_SSL || null,
    dbSslRejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED || null,
    pgSslMode: process.env.PGSSLMODE || null,
  };

  if (process.env.DATABASE_URL) {
    try {
      await db.init();
      await db.query('SELECT 1');
      info.dbConnected = true;
    } catch (err) {
      info.dbConnected = false;
      info.dbError = String(err && err.message ? err.message : err);
    }
  }

  return res.status(200).json({ ok: true, info });
};
