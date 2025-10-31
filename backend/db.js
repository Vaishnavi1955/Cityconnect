const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL DB");
    return pool.query("SELECT NOW()");
  })
  .then(res => {
    console.log("✅ Test Query Successful:", res.rows[0]);
  })
  .catch(err => {
    console.error("❌ DB connection error:", err.message);
  });

module.exports = pool;
