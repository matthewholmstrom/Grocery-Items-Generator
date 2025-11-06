const db = require('../database/db-connector').pool;

exports.createGroceryList = async (data) => {
  const { title, users_id } = data;
  const sql = `
    INSERT INTO grocery_lists (title, users_id)
    VALUES (?, ?)
  `;
  return db.promise().query(sql, [title, users_id]);
};

exports.getAllGroceryLists = async () => {
  const sql = `SELECT * FROM grocery_lists`;
  return db.promise().query(sql);
};

exports.getGroceryListById = async (id) => {
  const sql = `SELECT * FROM grocery_lists WHERE id = ?`;
  return db.promise().query(sql, [id]);
};

exports.getGroceryListsByUserId = async (users_id) => {
  const sql = `SELECT * FROM grocery_lists WHERE users_id = ?`;
  return db.promise().query(sql, [users_id]);
};

exports.updateGroceryList = async (id, updatedData) => {
  const { title } = updatedData;
  const sql = `UPDATE grocery_lists SET title = ? WHERE id = ?`;
  return db.promise().query(sql, [title, id]);
};

exports.deleteGroceryList = async (id) => {
  const sql = `DELETE FROM grocery_lists WHERE id = ?`;
  return db.promise().query(sql, [id]);
};
