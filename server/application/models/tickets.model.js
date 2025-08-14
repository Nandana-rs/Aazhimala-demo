const pool = require('../../system/database');

async function getAllActiveTickets() {
  const sql = `
    SELECT id, pass_type_id, issued_by, ticket_prefix, ticket_no, ticket_suffix,
           co, adults, adult_amount, children, child_amount,
           total_amount, total_paid, balance, date, time, status,
           created_at, updated_at
    FROM tickets
    WHERE status = 1
    ORDER BY created_at DESC
  `;
  const [rows] = await pool.query(sql);
  return rows;
}

async function getTicketById(id) {
  const sql = `SELECT * FROM tickets WHERE id = ? AND status = 1`;
  const [rows] = await pool.query(sql, [id]);
  return rows[0] || null;
}

async function createTicket(ticketData) {
  const sql = `
    INSERT INTO tickets (
      pass_type_id, issued_by, ticket_prefix, ticket_no, ticket_suffix, co,
      adults, adult_amount, children, child_amount, total_amount, total_paid,
      balance, date, time
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    ticketData.pass_type_id,
    ticketData.issued_by,
    ticketData.ticket_prefix,
    ticketData.ticket_no,
    ticketData.ticket_suffix,
    ticketData.co,
    ticketData.adults,
    ticketData.adult_amount,
    ticketData.children,
    ticketData.child_amount,
    ticketData.total_amount,
    ticketData.total_paid,
    ticketData.balance,
    ticketData.date,
    ticketData.time
  ];

  const [result] = await pool.query(sql, params);
  return result.insertId;
}

async function updateTicket(id, ticketData) {
  const sql = `
    UPDATE tickets
    SET pass_type_id = ?, issued_by = ?, ticket_prefix = ?, ticket_no = ?, ticket_suffix = ?, co = ?,
        adults = ?, adult_amount = ?, children = ?, child_amount = ?,
        total_amount = ?, total_paid = ?, balance = ?, date = ?, time = ?, status = ?
    WHERE id = ?
  `;
  const params = [
    ticketData.pass_type_id,
    ticketData.issued_by,
    ticketData.ticket_prefix,
    ticketData.ticket_no,
    ticketData.ticket_suffix,
    ticketData.co,
    ticketData.adults,
    ticketData.adult_amount,
    ticketData.children,
    ticketData.child_amount,
    ticketData.total_amount,
    ticketData.total_paid,
    ticketData.balance,
    ticketData.date,
    ticketData.time,
    ticketData.status,
    id
  ];

  const [result] = await pool.query(sql, params);
  return result.affectedRows;
}

async function softDeleteTicket(id) {
  const sql = `UPDATE tickets SET status = 0 WHERE id = ?`;
  const [result] = await pool.query(sql, [id]);
  return result.affectedRows;
}

module.exports = {
  getAllActiveTickets,
  getTicketById,
  createTicket,
  updateTicket,
  softDeleteTicket
};