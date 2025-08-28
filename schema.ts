import pool from './db';

async function createUserTable() {
  try {
   await pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    UNIQUE (username, email) -- 👈 prevent duplicates
  );
`);

    console.log("✅ 'users' table created (if not exists).");
  } catch (err) {
    console.error("❌ Failed to create 'users' table:", err);
  }
}

export default createUserTable;
