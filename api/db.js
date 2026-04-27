const { Pool } = require('pg');

const connectionString = process.env.DATABASE_URL || '';

// Determine SSL usage. Many hosted Postgres (Neon) require SSL.
const useSsl = (process.env.DB_SSL === 'true') || (process.env.PGSSLMODE === 'require') || (connectionString && connectionString.includes('sslmode=require'));
// By default, when DB_SSL_REJECT_UNAUTHORIZED is not set, do not rejectUnauthorized (Neon-friendly).
const rejectUnauthorizedEnv = (process.env.DB_SSL_REJECT_UNAUTHORIZED || '').toLowerCase();
const rejectUnauthorized = rejectUnauthorizedEnv === 'true' ? true : false;

if (!connectionString) {
  console.warn('[db] DATABASE_URL not set - database calls will fail until configured');
}

// Reuse pool across serverless invocations
let pool;
if (global.__pgPool) {
  pool = global.__pgPool;
} else {
  const opts = { connectionString };
  if (useSsl) {
    // If rejectUnauthorized is false we allow self-signed certs (Neon uses this in some setups)
    opts.ssl = { rejectUnauthorized };
    console.info('[db] SSL enabled for postgres pool (rejectUnauthorized=' + rejectUnauthorized + ')');
  }
  pool = new Pool(opts);
  global.__pgPool = pool;
}

async function query(text, params) {
  return pool.query(text, params);
}

async function init() {
  // create users table if it doesn't exist
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id text PRIMARY KEY,
      name text NOT NULL,
      email text UNIQUE NOT NULL,
      password text NOT NULL,
      role text,
      dept text,
      phone text,
      status text DEFAULT 'pending',
      avatar text,
      color text,
      created_at timestamptz DEFAULT now()
    );
  `);
}

module.exports = { query, init, pool };
