const pool = require('./db');

async function createUserTable() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT,
        email TEXT
      );
    `);
    console.log("✅ 'users' table created (if not exists).");
  } catch (err) {
    console.error("❌ Failed to create 'users' table:", err);
  }
}

module.exports = createUserTable;
