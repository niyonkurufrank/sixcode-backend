const pool = require("../config/db");

async function main() {
  await pool.query(`CREATE TABLE IF NOT EXISTS blogs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  )`);

  await pool.query("DELETE FROM blogs");

  await pool.query(`INSERT INTO blogs (title, description) VALUES
    ('First Blog', 'My first blog post'),
    ('Node Blog', 'Learning Node and Postgres'),
    ('SQL Blog', 'Learning plain SQL')`);

  console.log("Done");
  await pool.end();
}

main();