const ticketModel = require("../models/tickets.model");

module.exports = {
  // ✅ GET all active tickets
  getTickets: async (req, res) => {
    try {
      const tickets = await ticketModel.getAllActiveTickets();
      res.json({ success: true, data: tickets });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // ✅ GET ticket by ID
  getTicketById: async (req, res) => {
    try {
      const ticket = await ticketModel.getTicketById(req.params.id);
      if (!ticket) {
        return res.status(404).json({ success: false, message: "Ticket not found" });
      }
      res.json({ success: true, data: ticket });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // ✅ CREATE new ticket
  createTicket: async (req, res) => {
    try {
      const ticketId = await ticketModel.createTicket(req.body);
      res.status(201).json({ success: true, message: "Ticket created successfully", id: ticketId });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // ✅ UPDATE ticket
  updateTicket: async (req, res) => {
    try {
      const affectedRows = await ticketModel.updateTicket(req.params.id, req.body);
      if (!affectedRows) {
        return res.status(404).json({ success: false, message: "Ticket not found" });
      }
      res.json({ success: true, message: "Ticket updated successfully" });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // ✅ SOFT DELETE ticket
  deleteTicket: async (req, res) => {
    try {
      const affectedRows = await ticketModel.softDeleteTicket(req.params.id);
      if (!affectedRows) {
        return res.status(404).json({ success: false, message: "Ticket not found" });
      }
      res.json({ success: true, message: "Ticket deleted successfully (soft delete)" });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};
