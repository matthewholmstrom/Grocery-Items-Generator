/* 
    SETUP 
*/
const express = require('express');
const app = express();
PORT = 9124;
const db = require('./database/db-connector')

/* 
    ROUTES
*/
// Test database
app.get('/test-db', (req, res) => {
    // Define queries
    query1 = 'DROP TABLE IF EXISTS diagnostic;';
    query2 = 'CREATE TABLE diagnostic(id INT PRIMARY KEY AUTO_INCREMENT, text VARCHAR(255) NOT NULL);';
    query3 = 'INSERT INTO diagnostic (text) VALUES ("MySQL is working!")';
    query4 = 'SELECT * FROM diagnostic;';
    
    // Execute every query in an asynchronous manner, we want each query to finish before the next one starts

    // DROP TABLE...
    db.pool.query(query1, function (err, results, fields){

        // CREATE TABLE...
        db.pool.query(query2, function(err, results, fields){

            // INSERT INTO...
            db.pool.query(query3, function(err, results, fields){

                // SELECT *...
                db.pool.query(query4, function(err, results, fields){

                    // Send the results to the browser
                    let base = "<h1>MySQL Results:</h1>"
                    res.send(base + JSON.stringify(results));
                });
            });
        });
    });
});

// Home Page
app.get('/', (req, res) => {
    res.send('<h1>Welcome to Foodable</h1><p>This is the home page.</p>');
});

// Login Page
app.get('/login', (req, res) => {
    res.send('<h1>Login Page</h1>');
});

// Handle login form submission
app.post('/login', (req, res) => {
    res.send('Logging in user...');
});

// Sign Up Page
app.get('/signup', (req, res) => {
    res.send('<h1>Sign Up Page</h1>');
});

// Handle signup form submission
app.post('/signup', (req, res) => {
    res.send('Creating new user...');
});

// Profile Setup Page
app.get('/profile', (req, res) => {
    res.send('<h1>Profile Setup</h1>');
});

// Handle profile form submission
app.post('/profile', (req, res) => {
    res.send('Saving user profile...');
});

// Dashboard (list of grocery lists)
app.get('/dashboard', (req, res) => {
    res.send('<h1>Dashboard</h1><p>Here you’ll see all your grocery lists.</p>');
});

// Single Grocery List Page
app.get('/grocery-lists/:id', (req, res) => {
    const listId = req.params.id;
    res.send(`<h1>Grocery List ${listId}</h1>`);
});

// Add item to grocery list
app.post('/grocery-lists/:id/add-item', (req, res) => {
    const listId = req.params.id;
    res.send(`Adding item to grocery list ${listId}`);
});

/*
    LISTENER
*/
app.listen(PORT, function(){
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.')
});
