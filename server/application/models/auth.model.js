// server/application/models/auth.model.js
const db = require("../../system/database");

module.exports = {
  // Find user by username (case-insensitive)
  findUserByUsername: async (username) => {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE LOWER(username) = LOWER(?) LIMIT 1",
      [username]
    );
    return rows.length ? rows[0] : null;
  },

  // Save token to authentication table
  saveAuthToken: async (user_id, token, access) => {
    await db.query(
      "INSERT INTO authentication (user_id, token, access, status) VALUES (?, ?, ?, 1)",
      [user_id, token, access]
    );
  }
};
