const db = require('../database/db-connector').pool;

// Add a new user
exports.createUser = async (userData) => {
  const { username, password, email, first_name, last_name } = userData;
  const query = `
    INSERT INTO users (username, password, email, first_name, last_name)
    VALUES (?, ?, ?, ?, ?)
  `;
  return db.promise().query(query, [username, password, email, first_name, last_name]);
};

// Get all users
exports.getAllUsers = async () => {
  const query = `SELECT * FROM users`;
  return db.promise().query(query);
};

// Get a user by ID
exports.getUserById = async (id) => {
  const query = `SELECT * FROM users WHERE id = ?`;
  return db.promise().query(query, [id]);
};

// Edit a user
exports.updateUser = async (id, updatedData) => {
  const { username, password, email, first_name, last_name } = updatedData;
  const query = `
    UPDATE users
    SET username = ?, password = ?, email = ?, first_name = ?, last_name = ?
    WHERE id = ?
  `;
  return db.promise().query(query, [username, password, email, first_name, last_name, id]);
};

// Remove a user
exports.deleteUser = async (id) => {
  const query = `DELETE FROM users WHERE id = ?`;
  return db.promise().query(query, [id]);
};
