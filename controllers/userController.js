const User = require('../models/userModel.js');

// Login Page
exports.showLogin = (req, res) => {
    res.send('<h1>Login Page</h1>');
};

// Handle login form submission
exports.handleLogin = async (req, res) => {
    const { username, password } = req.body;
    res.send(`Logging in user ${username}...`);
};

// Sign Up Page
exports.showSignup = (req, res) => {
    res.send('<h1>Sign Up Page</h1>');
};

// Handle signup form submission
exports.handleSignup = async (req, res) => {
    try {
        await User.createUser(req.body);
        res.status(201).send('User created successfully!');
    }   catch (err) {
        res.status(500).send(`Error creating user: ${err.message}`);
    }
};

// List all users 
exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await User.getAllUsers();
    res.json(rows);
  } catch (err) {
    res.status(500).send(`Error fetching users: ${err.message}`);
  }
};

// Get single user by ID 
exports.getUserById = async (req, res) => {
  try {
    const [rows] = await User.getUserById(req.params.id);
    if (rows.length === 0) return res.status(404).send('User not found');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error fetching user: ${err.message}`);
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    await User.updateUser(req.params.id, req.body);
    res.send('User updated successfully!');
  } catch (err) {
    res.status(500).send(`Error updating user: ${err.message}`);
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    await User.deleteUser(req.params.id);
    res.send('User deleted successfully!');
  } catch (err) {
    res.status(500).send(`Error deleting user: ${err.message}`);
  }
};

// Profile Setup Page
exports.showProfile = (req, res) => {
    res.send('<h1>Profile Setup</h1>');
};

// Handle profile form submission
exports.saveProfile = (req, res) => {
    res.send('Saving user profile...');
};
