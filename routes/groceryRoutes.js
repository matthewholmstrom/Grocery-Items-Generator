const express = require('express');
const router = express.Router();
const groceryController = require('../controllers/groceryController');

// Dashboard (list of grocery lists)
router.get('/', groceryController.showDashboard);

// Single Grocery List Page
router.get('/:id', groceryController.showList);

// Add item to grocery list
router.post('/:id/add-item', groceryController.addItem);

module.exports = router;
