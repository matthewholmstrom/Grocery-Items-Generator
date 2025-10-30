const db = require('../database/db-connector');

// Dashboard (list of grocery lists)
exports.showDashboard = (req, res) => {
    res.send('<h1>Dashboard</h1><p>Here you’ll see all your grocery lists.</p>');
};

// Single Grocery List Page
exports.showList = (req, res) => {
    const listId = req.params.id;
    res.send(`<h1>Grocery List ${listId}</h1>`);
  };

// Add item to grocery list
exports.addItem = (req, res) => {
    const listId = req.params.id;
    res.send(`Adding item to grocery list ${listId}`);
  };
