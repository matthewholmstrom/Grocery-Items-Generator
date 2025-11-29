const mysql = require('mysql2');
require('dotenv').config(); 

let pool;

if (process.env.NODE_ENV === 'production') {
  pool = mysql.createPool({
    connectionLimit : process.env.DB_CONNECTION_LIMIT || 10,
    user            : process.env.DB_USER,
    password        : process.env.DB_PASS,
    database        : process.env.DB_NAME,
    socketPath      : `/cloudsql/${process.env.INSTANCE_CONNECTION_NAME}`
  });
} else {
  pool = mysql.createPool({
    connectionLimit : process.env.DB_CONNECTION_LIMIT || 10,
    host            : process.env.DB_HOST || '127.0.0.1',
    user            : process.env.DB_USER,
    password        : process.env.DB_PASS,
    database        : process.env.DB_NAME
  });
}

module.exports.pool = pool;
