import 'dotenv/config';
import { Pool } from 'pg';

const {
  DATABASE_URL,
  NODE_ENV,
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_SSL,
} = process.env;

if (!DATABASE_URL && !DB_HOST) {
  throw new Error('Database connection is not defined in the environment variables');
}

const usarSsl =
  NODE_ENV === 'production' ||
  DB_SSL === 'true' ||
  Boolean(DATABASE_URL?.includes('supabase')) ||
  Boolean(DB_HOST?.includes('supabase'));

const opcoesComuns = {
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: usarSsl ? { rejectUnauthorized: false } : false,
};

export const pool = DATABASE_URL
  ? new Pool({
      connectionString: DATABASE_URL,
      ...opcoesComuns,
    })
  : new Pool({
      host: DB_HOST,
      port: Number(DB_PORT ?? 5432),
      database: DB_NAME,
      user: DB_USER,
      password: DB_PASSWORD,
      ...opcoesComuns,
    });
