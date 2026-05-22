const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.POSTGRES_HOST || "localhost",
  port: process.env.POSTGRES_PORT || 5432,
  database: process.env.POSTGRES_DB || "nodeproject",
  user: process.env.POSTGRES_USER || "postgres",
  password: process.env.POSTGRES_PASSWORD || "postgres",
});

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
    );
  `);
}

async function getAllPosts() {
  const result = await pool.query(
    "SELECT id, content, created_at FROM posts ORDER BY created_at DESC"
  );
  return result.rows;
}

async function createPost(content) {
  const result = await pool.query(
    "INSERT INTO posts (content) VALUES ($1) RETURNING id, content, created_at",
    [content]
  );
  return result.rows[0];
}

module.exports = { migrate, getAllPosts, createPost };
