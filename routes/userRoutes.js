const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Home Page
router.get('/', (req, res) => {
    res.render('index');   
});

// Login Page
router.get('/login', userController.showLogin);

// Handle login form submission
router.post('/login', userController.handleLogin);

// Dashboard Page
router.get('/dashboard', userController.showDashboard);

// Sign Up Page
router.get('/signup', userController.showSignup);

// Handle signup form submission
router.post('/signup', userController.handleSignup);

// Profile settings page
router.get('/profile_settings', (req, res) => {
    res.render('profile_settings');
});

// Profile Setup Page
router.get('/profile', userController.showProfile);

// Handle profile form submission
router.post('/profile', userController.saveProfile);

router.get('/api/users', userController.getAllUsers);
router.get('/api/users/:id', userController.getUserById);
router.post('/api/users', userController.handleSignup); 
router.put('/api/users/:id', userController.updateUser);
router.delete('/api/users/:id', userController.deleteUser);

module.exports = router;
