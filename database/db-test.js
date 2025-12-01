require('dotenv').config(); 
const mysql = require('mysql2/promise');


async function testDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT
    });

    const [rows] = await connection.query('SELECT 1');
    console.log('DB connected! Result:', rows);

    await connection.end();
  } catch (err) {
    console.error('DB ERROR:', err);
  }
}

testDB();
