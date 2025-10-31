// backend/models/userModel.js
const pool = require('../db');

// Create a new user
exports.createUser = async (name, email, password, role = 'user') => {
  const result = await pool.query(
    'INSERT INTO users (full_name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, password, role]
  );
  return result.rows[0];
};

// Get user by email
exports.getUserByEmail = async (email) => {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
};
