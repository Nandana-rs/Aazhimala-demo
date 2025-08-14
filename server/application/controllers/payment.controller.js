const paymentModel = require('../models/payment.model');
const { sendResponse } = require('../../system/global');

exports.getPaymentMethods = async (req, res) => {
  try {
    const methods = await paymentModel.getAllActivePaymentMethods();
    sendResponse(res, 200, true, 'Payment methods fetched successfully', methods);
  } catch (err) {
    console.error('Error fetching payment methods:', err);
    sendResponse(res, 500, false, 'Database error');
  }
};

exports.createPaymentMethod = async (req, res) => {
  try {
    const { method_name } = req.body;
    if (!method_name) {
      return sendResponse(res, 400, false, 'method_name is required');
    }
    const id = await paymentModel.createPaymentMethod(method_name);
    sendResponse(res, 201, true, 'Payment method created', { id });
  } catch (err) {
    console.error('Error creating payment method:', err);
    sendResponse(res, 500, false, 'Database error');
  }
};

exports.updatePaymentMethod = async (req, res) => {
  try {
    const id = req.params.id;
    const { method_name, status } = req.body;
    if (!method_name || typeof status === 'undefined') {
      return sendResponse(res, 400, false, 'method_name and status are required');
    }
    const affectedRows = await paymentModel.updatePaymentMethod(id, method_name, status);
    if (affectedRows === 0) return sendResponse(res, 404, false, 'Payment method not found');
    sendResponse(res, 200, true, 'Payment method updated');
  } catch (err) {
    console.error('Error updating payment method:', err);
    sendResponse(res, 500, false, 'Database error');
  }
};

exports.deletePaymentMethod = async (req, res) => {
  try {
    const id = req.params.id;
    const affectedRows = await paymentModel.softDeletePaymentMethod(id);
    if (affectedRows === 0) return sendResponse(res, 404, false, 'Payment method not found');
    sendResponse(res, 200, true, 'Payment method deleted (soft)');
  } catch (err) {
    console.error('Error deleting payment method:', err);
    sendResponse(res, 500, false, 'Database error');
  }
};
