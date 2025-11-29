
const User = require('../models/userModel.js');
const GroceryList = require('../models/groceryListModel');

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
exports.showDashboard = async (req, res) => {
  try {
    const [rows] = await GroceryList.getAllGroceryLists();
    res.render('dashboard', { data: rows });
  } catch (err) {
    res.status(500).send(`Error loading dashboard: ${err.message}`);
  }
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

// Handle Signup
exports.handleSignup = async (req, res) => {
    try {
        const [result] = await User.createUser(req.body);
        const [rows] = await User.getUserById(result.insertId);
        res.status(200).json({
            success: true,           /*used ChatGPT with redirecting to profiles page after adding a user */
            user: rows[0],           /*https://chatgpt.com/share/692b4195-1e9c-800b-ac3a-f4a0434829dd*/
            direct: "/api/profiles"  /*https://chatgpt.com/share/692b4195-1e9c-800b-ac3a-f4a0434829dd*/
        });
    } catch (err) {
        res.status(500).json(`Error fetching user: ${err.message}`);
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
