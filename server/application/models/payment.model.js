const pool = require('../../system/database');

async function getAllActivePaymentMethods() {
  const sql = `SELECT id, method_name, status, created_at, updated_at FROM payment_methods WHERE status = 1 ORDER BY method_name`;
  const [rows] = await pool.query(sql);
  return rows;
}

async function createPaymentMethod(methodName) {
  const sql = `INSERT INTO payment_methods (method_name, status, created_at) VALUES (?, 1, NOW())`;
  const [result] = await pool.query(sql, [methodName]);
  return result.insertId;
}

async function updatePaymentMethod(id, methodName, status) {
  const sql = `UPDATE payment_methods SET method_name = ?, status = ?, updated_at = NOW() WHERE id = ?`;
  const [result] = await pool.query(sql, [methodName, status, id]);
  return result.affectedRows;
}

async function softDeletePaymentMethod(id) {
  const sql = `UPDATE payment_methods SET status = 0, updated_at = NOW() WHERE id = ?`;
  const [result] = await pool.query(sql, [id]);
  return result.affectedRows;
}

module.exports = {
  getAllActivePaymentMethods,
  createPaymentMethod,
  updatePaymentMethod,
  softDeletePaymentMethod
};
