const ticketPaymentModel = require('../models/ticketpayment.model');

// Get all ticket payments
exports.getAllTicketPayments = async (req, res) => {
  try {
    const payments = await ticketPaymentModel.getAllTicketPayments();
    res.json(payments);
  } catch (err) {
    console.error('Error fetching ticket payments:', err);
    res.status(500).json({ error: 'Database error' });
  }
};

// Get a single ticket payment by ID
exports.getTicketPaymentById = async (req, res) => {
  try {
    const payment = await ticketPaymentModel.getTicketPaymentById(req.params.id);
    if (!payment) {
      return res.status(404).json({ error: 'Ticket payment not found' });
    }
    res.json(payment);
  } catch (err) {
    console.error('Error fetching ticket payment:', err);
    res.status(500).json({ error: 'Database error' });
  }
};

// Create a new ticket payment
exports.createTicketPayment = async (req, res) => {
  try {
    const newId = await ticketPaymentModel.createTicketPayment(req.body);
    res.status(201).json({ message: 'Ticket payment created', id: newId });
  } catch (err) {
    console.error('Error creating ticket payment:', err);
    res.status(500).json({ error: 'Database error' });
  }
};

// Update an existing ticket payment
exports.updateTicketPayment = async (req, res) => {
  try {
    const affectedRows = await ticketPaymentModel.updateTicketPayment(req.params.id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Ticket payment not found' });
    }
    res.json({ message: 'Ticket payment updated' });
  } catch (err) {
    console.error('Error updating ticket payment:', err);
    res.status(500).json({ error: 'Database error' });
  }
};

// Soft delete a ticket payment
exports.deleteTicketPayment = async (req, res) => {
  try {
    const affectedRows = await ticketPaymentModel.softDeleteTicketPayment(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Ticket payment not found or already deleted' });
    }
    res.json({ message: 'Ticket payment deleted (soft)' });
  } catch (err) {
    console.error('Error deleting ticket payment:', err);
    res.status(500).json({ error: 'Database error' });
  }
};
