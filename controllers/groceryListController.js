const GroceryList = require('../models/groceryListModel');

// Dashboard (list of grocery lists)
exports.showDashboard = (req, res) => {
    res.send('<h1>Dashboard</h1><p>Here you’ll see all your grocery lists.</p>');
};

// Single Grocery List Page
exports.showList = (req, res) => {
    const listId = req.params.id;
    res.send(`<h1>Grocery List ${listId}</h1>`);
  };

// Render Grocery Lists
exports.renderAllGroceryLists = async (req, res) => {
  try {
    const [rows] = await GroceryList.getAllGroceryLists();
    res.render('grocery_list', { data: rows });
  } catch (err) {
    res.status(500).send(`Error fetching grocery lists: ${err.message}`);
  }
};

// Add item to grocery list
exports.addItem = (req, res) => {
    const listId = req.params.id;
    res.send(`Adding item to grocery list ${listId}`);
  };

exports.createGroceryList = async (req, res) => {
  try {
    const [result] = await GroceryList.createGroceryList(req.body);
    const [row] = await GroceryList.getGroceryListById(result.insertId);
    res.status(200).json(row); 
  } catch (err) {
    res.status(500).send(`Error creating grocery list: ${err.message}`);
  }
};

exports.getAllGroceryLists = async (req, res) => {
  try {
    const [rows] = await GroceryList.getAllGroceryLists();
    res.json(rows);
  } catch (err) {
    res.status(500).send(`Error fetching grocery lists: ${err.message}`);
  }
};

exports.getGroceryListById = async (req, res) => {
  try {
    const [rows] = await GroceryList.getGroceryListById(req.params.id);
    if (rows.length === 0) return res.status(404).send('Grocery list not found');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error fetching grocery list: ${err.message}`);
  }
};

exports.getGroceryListsByUserId = async (req, res) => {
  try {
    const [rows] = await GroceryList.getGroceryListsByUserId(req.params.user_id);
    res.json(rows);
  } catch (err) {
    res.status(500).send(`Error fetching user grocery lists: ${err.message}`);
  }
};

exports.updateGroceryList = async (req, res) => {
  try {
    await GroceryList.updateGroceryList(req.params.id, req.body);
    res.send('Grocery list updated successfully!');
  } catch (err) {
    res.status(500).send(`Error updating grocery list: ${err.message}`);
  }
};

exports.deleteGroceryList = async (req, res) => {
  try {
    await GroceryList.deleteGroceryList(req.params.id);
    res.send('Grocery list deleted successfully!');
  } catch (err) {
    res.status(500).send(`Error deleting grocery list: ${err.message}`);
  }
};

