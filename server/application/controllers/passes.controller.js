// server/application/controllers/passes.controller.js
const passesModel = require("../models/passes.model");
const { sendResponse } = require("../../system/global");

module.exports = {
  getPasses: async (req, res) => {
    try {
      const passes = await passesModel.getAllPasses();
      sendResponse(res, 200, true, "Passes fetched successfully", passes);
    } catch (err) {
      console.error("Error fetching passes:", err);
      sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  addPass: async (req, res) => {
    try {
      const passData = req.body;
      // Add basic validation as needed
      if (!passData.name) {
        return sendResponse(res, 400, false, "Pass name is required");
      }

      const newPassId = await passesModel.addPass(passData);
      sendResponse(res, 201, true, "Pass added successfully", { id: newPassId });
    } catch (err) {
      console.error("Error adding pass:", err);
      sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  updatePass: async (req, res) => {
    try {
      const passId = req.params.id;
      const passData = req.body;

      const existingPass = await passesModel.getPassById(passId);
      if (!existingPass) {
        return sendResponse(res, 404, false, "Pass not found");
      }

      await passesModel.updatePass(passId, passData);
      sendResponse(res, 200, true, "Pass updated successfully");
    } catch (err) {
      console.error("Error updating pass:", err);
      sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  deletePass: async (req, res) => {
    try {
      const passId = req.params.id;

      const existingPass = await passesModel.getPassById(passId);
      if (!existingPass) {
        return sendResponse(res, 404, false, "Pass not found");
      }

      await passesModel.deletePass(passId);
      sendResponse(res, 200, true, "Pass deleted successfully");
    } catch (err) {
      console.error("Error deleting pass:", err);
      sendResponse(res, 500, false, "Internal Server Error");
    }
  }
};
