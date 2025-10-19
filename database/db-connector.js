// Load variables from .env
require('dotenv').config(); 
// Get an instance of mysql we can use in the app
const mysql = require('mysql2')

// Create a 'connection pool' using the provided credentials
let pool = mysql.createPool({
    connectionLimit : process.env.DB_CONNECTION_LIMIT || 10,
    host            : process.env.DB_HOST,
    user            : process.env.DB_USER,
    password        : process.env.DB_PASS,
    database        : process.env.DB_NAME
})

// Export it for use in our applicaiton
module.exports.pool = pool;
