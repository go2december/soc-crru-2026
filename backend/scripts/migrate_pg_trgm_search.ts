import { Pool } from 'pg';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

async function runPgTrgmSearchMigration() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }

  const sqlPath = path.resolve(
    __dirname,
    '../drizzle/migrations/0009_pg_trgm_search_indexes.sql',
  );
  const migrationSql = fs.readFileSync(sqlPath, 'utf8');

  const pool = new Pool({ connectionString });
  const client = await pool.connect();

  try {
    console.log('🚀 Starting pg_trgm search indexes migration...');
    await client.query(migrationSql);
    console.log('✅ pg_trgm extension and GIN indexes created successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

runPgTrgmSearchMigration().catch((err) => {
  console.error(err);
  process.exit(1);
});
