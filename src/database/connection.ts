import 'dotenv/config';
import { Pool } from 'pg';

const { DATABASE_URL, NODE_ENV } = process.env;

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in the environment variables');
}

const isProduction = NODE_ENV === 'production';

export const pool = new Pool({
  connectionString: DATABASE_URL,
  max: 10, // limite de conexões
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: isProduction
    ? { rejectUnauthorized: false }
    : false,
});