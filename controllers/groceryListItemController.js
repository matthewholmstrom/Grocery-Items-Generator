const GroceryListItem = require('../models/groceryListItemModel');

exports.createItem = async (req, res) => {
  console.log(req.body);
  try {
    const [result] = await GroceryListItem.createItem(req.body);
    const [rows] = await GroceryListItem.getItemById(result.insertId);
    res.status(200).json(rows); 
  } catch (err) {
    res.status(500).send(`Error creating item: ${err.message}`);
  }
};

exports.getAllItems = async (req, res) => {
  try {
    const [rows] = await GroceryListItem.getAllItems();
    res.json(rows);
  } catch (err) {
    res.status(500).send(`Error fetching items: ${err.message}`);
  }
};

exports.getItemById = async (req, res) => {
  try {
    const [rows] = await GroceryListItem.getItemById(req.params.id);
    if (rows.length === 0) return res.status(404).send('Item not found');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error fetching item: ${err.message}`);
  }
};

exports.getItemsByListId = async (req, res) => {
  try {
    const [rows] = await GroceryListItem.getItemsByListId(req.params.grocery_lists_id);
    res.json(rows);
  } catch (err) {
    res.status(500).send(`Error fetching items for list: ${err.message}`);
  }
};

exports.updateItem = async (req, res) => {
  console.log(req.body);
  try {
    await GroceryListItem.updateItem(req.params.id, req.body);
    const [rows] = await GroceryListItem.getItemById(req.params.id);
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error updating item: ${err.message}`);
  }
};

exports.deleteItem = async (req, res) => {
  try {
    await GroceryListItem.deleteItem(req.params.id);
    res.send('Grocery list item deleted successfully!');
  } catch (err) {
    res.status(500).send(`Error deleting item: ${err.message}`);
  }
};
