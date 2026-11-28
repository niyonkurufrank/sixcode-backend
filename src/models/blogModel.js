const pool = require("../config/db");

async function getAll(search) {
  if (search) {
    const r = await pool.query("SELECT * FROM blogs WHERE title ILIKE $1 ORDER BY created_at DESC", [`%${search}%`]);
    return r.rows;
  }
  const r = await pool.query("SELECT * FROM blogs ORDER BY created_at DESC");
  return r.rows;
}

async function findById(id) {
  const r = await pool.query("SELECT * FROM blogs WHERE id = $1", [id]);
  return r.rows[0];
}

async function create(title, description, image_url) {
  const r = await pool.query("INSERT INTO blogs (title, description, image_url) VALUES ($1, $2, $3) RETURNING *", [title, description, image_url]);
  return r.rows[0];
}

async function update(id, title, description, image_url) {
  const r = await pool.query("UPDATE blogs SET title=$1, description=$2, image_url=$3, updated_at=NOW() WHERE id=$4 RETURNING *", [title, description, image_url, id]);
  return r.rows[0];
}

async function remove(id) {
  const r = await pool.query("DELETE FROM blogs WHERE id=$1 RETURNING *", [id]);
  return r.rows[0];
}

module.exports = { getAll, findById, create, update, remove };