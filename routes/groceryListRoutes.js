const express = require('express');
const router = express.Router();
const groceryListController = require('../controllers/groceryListController');

/*router.get('/', groceryListController.getAllGroceryLists);*/
router.get('/', groceryListController.renderAllGroceryLists);
router.get('/:id', groceryListController.getGroceryListById);
router.get('/user/:user_id', groceryListController.getGroceryListsByUserId);
router.post('/', groceryListController.createGroceryList);
router.put('/:id', groceryListController.updateGroceryList);
router.delete('/:id', groceryListController.deleteGroceryList);

module.exports = router;
