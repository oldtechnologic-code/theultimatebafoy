import { Pool, type PoolClient } from "pg";

/**
 * Connexion PostgreSQL (Supabase).
 * Le site utilise la MÊME base que l'application de gestion.
 * Le pooler (DATABASE_URL, port 6543) est utilisé pour les requêtes.
 */

const globalForPg = globalThis as unknown as {
  __pgPool?: Pool;
};

function createPool(): Pool {
  const url = process.env.DATABASE_URL || process.env.DIRECT_URL;
  return new Pool({
    connectionString: url,
    ssl:
      // Supabase requiert TLS. Sur certains hôtes, rejectUnauthorized:false
      // est nécessaire (certificats auto-signés / proxy).
      process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
    // Nombre de connexions max côté serveurless
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
}

export function getPool(): Pool {
  if (!globalForPg.__pgPool) {
    globalForPg.__pgPool = createPool();
  }
  return globalForPg.__pgPool;
}

/** Exécute une requête paramétrée. */
export async function q<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const pool = getPool();
  const res = await pool.query(text, params);
  return res.rows as T[];
}

export async function qOne<T = any>(text: string, params: any[] = []): Promise<T | null> {
  const pool = getPool();
  const res = await pool.query(text, params);
  return (res.rows[0] as T) ?? null;
}

/** Vérifie que la base est joignable. */
export async function checkDbConnection(): Promise<boolean> {
  try {
    await q("SELECT 1");
    return true;
  } catch {
    return false;
  }
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const pool = getPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}
