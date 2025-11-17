const db = require('../database/db-connector').pool;

exports.createItem = async (data) => {
  const { item_name, quantity, is_checked = 0, grocery_lists_id, foods_id = null } = data;
  const sql = `
    INSERT INTO grocery_list_items (item_name, quantity, is_checked, grocery_lists_id, foods_id)
    VALUES (?, ?, ?, ?, ?)
  `;
  return db.promise().query(sql, [item_name, quantity, is_checked, grocery_lists_id, foods_id]);
};

exports.getAllItems = async () => {
  const sql = `SELECT * FROM grocery_list_items`;
  return db.promise().query(sql);
};

exports.getItemById = async (id) => {
  const sql = `SELECT * FROM grocery_list_items WHERE id = ?`;
  return db.promise().query(sql, [id]);
};

exports.getItemsByListId = async (grocery_lists_id) => {
  const sql = `
    SELECT gli.*, f.name AS food_name
    FROM grocery_list_items AS gli
    LEFT JOIN foods AS f ON gli.foods_id = f.id
    WHERE grocery_lists_id = ?
  `;
  return db.promise().query(sql, [grocery_lists_id]);
};

exports.updateItem = async (id, updatedData) => {
  const { item_name, quantity, is_checked, grocery_lists_id, foods_id } = updatedData;
  const sql = `
    UPDATE grocery_list_items
    SET item_name = ?, quantity = ?, is_checked = ?, grocery_lists_id = ?, foods_id = ?
    WHERE id = ?
  `;
  return db.promise().query(sql, [item_name, quantity, is_checked, grocery_lists_id, foods_id, id]);
};

exports.deleteItem = async (id) => {
  const sql = `DELETE FROM grocery_list_items WHERE id = ?`;
  return db.promise().query(sql, [id]);
};
