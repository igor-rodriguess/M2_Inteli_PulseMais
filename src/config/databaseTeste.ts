import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

type ConfigCamposSeparados = {
  host?: string;
  port: number;
  database?: string;
  user?: string;
  password?: string;
};

const extrairHost = (valor?: string): string | undefined => {
  if (!valor) return undefined;

  const supabaseHost = valor.match(/db\.[a-z0-9-]+\.supabase\.co/i)?.[0];

  if (supabaseHost) return supabaseHost;

  return valor;
};

const extrairConfigDeConnectionStringInvalida = (
  valor?: string,
): ConfigCamposSeparados | undefined => {
  if (!valor?.startsWith('postgres')) return undefined;

  const resultado = valor.match(
    /^postgres(?:ql)?:\/\/([^:]+):([\s\S]+)@(db\.[a-z0-9-]+\.supabase\.co)(?::(\d+))?\/([^?]+)/i,
  );

  if (!resultado) return undefined;

  return {
    user: resultado[1],
    password: resultado[2],
    host: resultado[3],
    port: Number(resultado[4] ?? 5432),
    database: resultado[5],
  };
};

const obterConnectionString = (): string | undefined => {
  if (process.env.DATABASE_URL) {
    try {
      new URL(process.env.DATABASE_URL);
      return process.env.DATABASE_URL;
    } catch {
      return undefined;
    }
  }

  const host = process.env.DB_HOST;

  if (!host?.startsWith('postgres://') && !host?.startsWith('postgresql://')) {
    return undefined;
  }

  try {
    new URL(host);
    return host;
  } catch {
    return undefined;
  }
};

const connectionString =
  obterConnectionString();
const configExtraida = extrairConfigDeConnectionStringInvalida(process.env.DATABASE_URL);

const usarSsl =
  process.env.DB_SSL === 'true' ||
  Boolean(connectionString?.includes('supabase')) ||
  Boolean(configExtraida?.host?.includes('supabase')) ||
  Boolean(process.env.DB_HOST?.includes('supabase'));

const pool = connectionString
  ? new Pool({
      connectionString,
      connectionTimeoutMillis: 10000,
      ssl: usarSsl ? { rejectUnauthorized: false } : false,
    })
  : configExtraida
    ? new Pool({
        ...configExtraida,
        connectionTimeoutMillis: 10000,
        ssl: usarSsl ? { rejectUnauthorized: false } : false,
      })
  : new Pool({
      host: extrairHost(process.env.DB_HOST),
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectionTimeoutMillis: 10000,
      ssl: usarSsl ? { rejectUnauthorized: false } : false,
    });

export default pool;
