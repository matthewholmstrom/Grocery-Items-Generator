
const User = require('../models/userModel.js');

// Login Page
exports.showLogin = (req, res) => {
    res.render('login');
};

// Handle login form submission
exports.handleLogin = async (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    res.redirect('/dashboard');
  } else {
    res.status(400).send('Invalid login information');
  }
};

// Dashboard Page
exports.showDashboard = (req, res) => {
  res.render('dashboard'); 
};


// Sign Up Page
exports.showSignup = async (req, res) => {
      try {
    const [rows] = await User.getAllUsers();
    res.render('signup', { data: rows });
  } catch (err) {
    res.status(500).send(`Error fetching users: ${err.message}`);
  }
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
    res.render('signup', { data: rows });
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
    const [rows] = await User.getUserById(req.params.id);
    if (rows.length === 0) {
      return res.status(404).send('User was not found');
    }
    res.status(200).json(rows[0]); 
  } catch (err) {
    res.status(500).send(`Error could not update user: ${err.message}`);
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
     res.render('profiles');
};


// Handle profile form submission
exports.saveProfile = (req, res) => {
    res.send('Saving user profile...');
};
