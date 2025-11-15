const express = require('express');
const router = express.Router();
const itemController = require('../controllers/groceryListItemController');
const GroceryListItem = require('../models/groceryListItemModel');

router.get('/', async (req, res) => {
  try {
    const [rows] = await GroceryListItem.getAllItems();
    res.render('grocery_items', { data: rows });
  } catch (err) {
    res.status(500).send(`Error fetching items: ${err.message}`);
  }
});

router.get('/', itemController.getAllItems);
router.get('/:id', itemController.getItemById);
router.get('/list/:grocery_lists_id', itemController.getItemsByListId);
router.post('/', itemController.createItem);
router.put('/:id', itemController.updateItem);
router.delete('/:id', itemController.deleteItem);

module.exports = router;
