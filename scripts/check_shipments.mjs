import mysql from 'mysql2/promise';

const DB_CONFIG = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectTimeout: 30000,
  ssl: false
};

if (!DB_CONFIG.host || !DB_CONFIG.user || !DB_CONFIG.password || !DB_CONFIG.database) {
  throw new Error('Set DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME environment variables before running.');
}

async function check() {
  const conn = await mysql.createConnection(DB_CONFIG);
  const [rows] = await conn.query('SELECT * FROM shipments');
  console.log('Shipments in MySQL:', rows);
  await conn.end();
}

check();
