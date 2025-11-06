const express = require('express');
const router = express.Router();
const itemController = require('../controllers/groceryListItemController');

router.get('/', itemController.getAllItems);
router.get('/:id', itemController.getItemById);
router.get('/list/:grocery_lists_id', itemController.getItemsByListId);
router.post('/', itemController.createItem);
router.put('/:id', itemController.updateItem);
router.delete('/:id', itemController.deleteItem);

module.exports = router;
