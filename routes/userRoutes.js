const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Home Page
router.get('/', (req, res) => {
    res.send('<h1>Welcome to Foodable</h1><p>This is the home page.</p>');
});

// Login Page
router.get('/login', userController.showLogin);

// Handle login form submission
router.post('/login', userController.handleLogin);

// Sign Up Page
router.get('/signup', userController.showSignup);

// Handle signup form submission
router.post('/signup', userController.handleSignup);

// Profile Setup Page
router.get('/profile', userController.showProfile);

// Handle profile form submission
router.post('/profile', userController.saveProfile);

module.exports = router;
