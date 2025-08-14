
const pool = require('../../system/database');

async function getAllTicketPayments() {
  const sql = `
    SELECT tp.id,
           tp.ticket_id,
           tp.payment_method_id,
           pm.method_name AS payment_method,
           tp.amount,
           tp.status,
           tp.created_at,
           tp.updated_at
    FROM ticket_payments tp
    JOIN payment_methods pm ON tp.payment_method_id = pm.id
    WHERE tp.status = 1
    ORDER BY tp.created_at DESC
  `;
  const [rows] = await pool.query(sql);
  return rows;
}

async function getTicketPaymentById(id) {
  const sql = `
    SELECT tp.id,
           tp.ticket_id,
           tp.payment_method_id,
           pm.method_name AS payment_method,
           tp.amount,
           tp.status,
           tp.created_at,
           tp.updated_at
    FROM ticket_payments tp
    JOIN payment_methods pm ON tp.payment_method_id = pm.id
    WHERE tp.id = ? AND tp.status = 1
  `;
  const [rows] = await pool.query(sql, [id]);
  return rows[0] || null;
}

async function createTicketPayment(data) {
  const sql = `
    INSERT INTO ticket_payments (ticket_id, payment_method_id, amount)
    VALUES (?, ?, ?)
  `;
  const [result] = await pool.query(sql, [
    data.ticket_id,
    data.payment_method_id,
    data.amount
  ]);
  return result.insertId;
}

async function updateTicketPayment(id, data) {
  const sql = `
    UPDATE ticket_payments
    SET ticket_id = ?, payment_method_id = ?, amount = ?, status = ?
    WHERE id = ?
  `;
  const [result] = await pool.query(sql, [
    data.ticket_id,
    data.payment_method_id,
    data.amount,
    data.status,
    id
  ]);
  return result.affectedRows;
}

async function softDeleteTicketPayment(id) {
  const sql = `UPDATE ticket_payments SET status = 0 WHERE id = ?`;
  const [result] = await pool.query(sql, [id]);
  return result.affectedRows;
}

module.exports = {
  getAllTicketPayments,
  getTicketPaymentById,
  createTicketPayment,
  updateTicketPayment,
  softDeleteTicketPayment
};


