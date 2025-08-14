const db = require("../../system/database");
const bcrypt = require("bcryptjs");

module.exports = {
  getUsers: async (page = 1, limit = 5) => {
    const offset = (page - 1) * limit;
    const [rows] = await db.query(
      "SELECT * FROM users WHERE status = 1 LIMIT ? OFFSET ?",
      [parseInt(limit), parseInt(offset)]
    );
    return rows;
  },

  getUserById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE id = ? AND status = 1",
      [id]
    );
    return rows.length ? rows[0] : null;
  },

  createUser: async (user) => {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const { name, access, username } = user;
    const [result] = await db.query(
      "INSERT INTO users (name, access, username, password, status, created_at) VALUES (?, ?, ?, ?, 1, NOW())",
      [name, access, username, hashedPassword]
    );
    return result.insertId;
  },

  updateUser: async (id, user) => {
    let hashedPassword = null;
    if (user.password) {
      hashedPassword = await bcrypt.hash(user.password, 10);
    }
    const { name, access, username, blocked } = user;
    const [result] = await db.query(
      `UPDATE users SET
         name = ?,
         access = ?,
         username = ?,
         ${hashedPassword ? "password = ?," : ""}
         blocked = ?,
         updated_at = NOW()
       WHERE id = ?`,
      hashedPassword
        ? [name, access, username, hashedPassword, blocked ? 1 : 0, id]
        : [name, access, username, blocked ? 1 : 0, id]
    );
    return result.affectedRows > 0;
  },

  deleteUser: async (id) => {
    // Soft delete: set status = 0 and update updated_at timestamp
    const [result] = await db.query(
      "UPDATE users SET status = 0, updated_at = NOW() WHERE id = ?",
      [id]
    );
    return result.affectedRows > 0;
  },
};
