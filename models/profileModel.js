const db = require('../database/db-connector').pool;

exports.createProfile = async (profileData) => {
  const { diet_type, allergies, goal, users_id } = profileData;
  const sql = `
    INSERT INTO profiles (diet_type, allergies, goal, users_id)
    VALUES (?, ?, ?, ?)
  `;
  return db.promise().query(sql, [diet_type, allergies, goal, users_id]);
};

exports.getAllProfiles = async () => {
  const sql = `SELECT * FROM profiles`;
  return db.promise().query(sql);
};

exports.getProfileById = async (id) => {
  const sql = `SELECT * FROM profiles WHERE id = ?`;
  return db.promise().query(sql, [id]);
};

exports.getProfileByUserId = async (users_id) => {
  const sql = `SELECT * FROM profiles WHERE users_id = ?`;
  return db.promise().query(sql, [users_id]);
};

exports.updateProfile = async (id, updatedData) => {
  const { diet_type, allergies, goal, users_id } = updatedData;
  const sql = `
    UPDATE profiles
    SET diet_type = ?, allergies = ?, goal = ?, users_id = ?
    WHERE id = ?
  `;
  return db.promise().query(sql, [diet_type, allergies, goal, users_id, id]);
};

exports.deleteProfile = async (id) => {
  const sql = `DELETE FROM profiles WHERE id = ?`;
  return db.promise().query(sql, [id]);
};
