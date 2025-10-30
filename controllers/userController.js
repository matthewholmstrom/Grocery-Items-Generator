const db = require('../database/db-connector')

// Home Page
exports.showLogin = (req, res) => {
    res.send('<h1>Welcome to Foodable</h1><p>This is the home page.</p>');
};

// Login Page
exports.showLogin = (req, res) => {
    res.send('<h1>Login Page</h1>');
};

// Handle login form submission
exports.handleLogin = (req, res) => {
    res.send('Logging in user...');
};

// Sign Up Page
exports.showSignup = (req, res) => {
    res.send('<h1>Sign Up Page</h1>');
};

// Handle signup form submission
exports.handleSignup = (req, res) => {
    res.send('Creating new user...');
};

// Profile Setup Page
exports.showProfile = (req, res) => {
    res.send('<h1>Profile Setup</h1>');
};

// Handle profile form submission
exports.saveProfile = (req, res) => {
    res.send('Saving user profile...');
};
