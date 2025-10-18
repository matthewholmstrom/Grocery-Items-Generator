// Get an instance of mysql we can use in the app
const mysql = require('mysql2')

// Create a 'connection pool' using the provided credentials
let pool = mysql.createPool({
    connectionLimit : 10,
    host            : '127.0.0.1',
    user            : 'root',
    password        : '',
    database        : 'foodable'
})

// Export it for use in our applicaiton
module.exports.pool = pool;
