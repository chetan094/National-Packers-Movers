import mysql from 'mysql2/promise';

if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_NAME) {
  throw new Error('Set DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME environment variables before running.');
}

const c = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

const [res] = await c.query("DELETE FROM `leads` WHERE `email` = 'zero-supabase-test@npm.com'");
console.log(`Cleaned up ${res.affectedRows} simulated test lead(s)`);
await c.end();
