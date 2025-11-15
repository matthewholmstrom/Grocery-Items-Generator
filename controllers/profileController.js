const Profile = require('../models/profileModel');

exports.createProfile = async (req, res) => {
  try {
    const { diet_type, allergies, goal, users_id } = req.body;

    // Validate minimal required fields
    if (!diet_type || !users_id) {
      return res.status(400).json({ error: "diet_type and users_id required" });
    }

    // Insert profile
    const [result] = await Profile.createProfile({ diet_type, allergies, goal, users_id });

    // Fetch newly created row
    const [rows] = await Profile.getProfileById(result.insertId);
    const newProfile = rows[0];

    // Return clean JSON
    res.status(201).json(newProfile);
  } catch (err) {
    console.error("Error creating profile:", err);
    res.status(500).json({ error: `Error creating profile: ${err.message}` });
  }
};

exports.getAllProfiles = async (req, res) => {
  try {
    const [rows] = await Profile.getAllProfiles();
    res.render('profiles', { data: rows });
  } catch (err) {
    res.status(500).send(`Error fetching profiles: ${err.message}`);
  }
};

exports.getProfileById = async (req, res) => {
  try {
    const [rows] = await Profile.getProfileById(req.params.id);
    if (rows.length === 0) return res.status(404).send('Profile not found');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error fetching profile: ${err.message}`);
  }
};

exports.getProfileByUserId = async (req, res) => {
  try {
    const [rows] = await Profile.getProfileByUserId(req.params.user_id);
    if (rows.length === 0) return res.status(404).send('Profile not found for this user');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(`Error fetching profile by user: ${err.message}`);
  }
};

exports.updateProfile = async (req, res) => {
  try {
    await Profile.updateProfile(req.params.id, req.body);
    const [rows] = await Profile.getProfileById(req.params.id);
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: `Error updating profile: ${err.message}` });
  }
};

// DELETE
exports.deleteProfile = async (req, res) => {
  try {
    await Profile.deleteProfile(req.params.id);
    res.send('Profile deleted successfully!');
  } catch (err) {
    res.status(500).send(`Error deleting profile: ${err.message}`);
  }
};
