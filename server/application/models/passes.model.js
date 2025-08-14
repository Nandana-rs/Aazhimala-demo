// server/application/models/passes.model.js
const db = require("../../system/database");

module.exports = {
  getAllPasses: async () => {
    const [rows] = await db.query("SELECT * FROM passes WHERE status = 1 ORDER BY id DESC");
    return rows;
  },

  getPassById: async (id) => {
    const [rows] = await db.query("SELECT * FROM passes WHERE id = ? AND status = 1", [id]);
    return rows.length ? rows[0] : null;
  },

  addPass: async (pass) => {
    const {
      name,
      ticket_prefix,
      ticket_number,
      ticket_suffix,
      adults,
      price_per_adult,
      children,
      price_per_child,
    } = pass;

    const result = await db.query(
      `INSERT INTO passes 
        (name, ticket_prefix, ticket_number, ticket_suffix, adults, price_per_adult, children, price_per_child, status, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, NOW())`,
      [name, ticket_prefix, ticket_number, ticket_suffix, adults, price_per_adult, children, price_per_child]
    );
    return result[0].insertId;
  },

  updatePass: async (id, pass) => {
    const {
      name,
      ticket_prefix,
      ticket_number,
      ticket_suffix,
      adults,
      price_per_adult,
      children,
      price_per_child,
    } = pass;

    await db.query(
      `UPDATE passes SET 
        name = ?, 
        ticket_prefix = ?, 
        ticket_number = ?, 
        ticket_suffix = ?, 
        adults = ?, 
        price_per_adult = ?, 
        children = ?, 
        price_per_child = ?, 
        updated_at = NOW()
       WHERE id = ?`,
      [name, ticket_prefix, ticket_number, ticket_suffix, adults, price_per_adult, children, price_per_child, id]
    );
  },

  deletePass: async (id) => {
    // Soft delete: set status = 0
    await db.query("UPDATE passes SET status = 0, updated_at = NOW() WHERE id = ?", [id]);
  }
};
