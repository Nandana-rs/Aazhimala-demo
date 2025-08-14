const usersModel = require("../models/users.model");
const { sendResponse } = require("../../system/global");

module.exports = {
  getUsers: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 5;
      const users = await usersModel.getUsers(page, limit);
      return sendResponse(res, 200, true, "Users fetched", users);
    } catch (err) {
      console.error(err);
      return sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  addUser: async (req, res) => {
    try {
      const { name, access, username, password } = req.body;
      if (!name || !access || !username || !password) {
        return sendResponse(res, 400, false, "Missing required fields");
      }
      const userId = await usersModel.createUser({ name, access, username, password });
      return sendResponse(res, 201, true, "User created", { userId });
    } catch (err) {
      console.error(err);
      return sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  updateUser: async (req, res) => {
    try {
      const id = req.params.id;
      const user = req.body;
      const success = await usersModel.updateUser(id, user);
      if (success) {
        return sendResponse(res, 200, true, "User updated");
      } else {
        return sendResponse(res, 404, false, "User not found");
      }
    } catch (err) {
      console.error(err);
      return sendResponse(res, 500, false, "Internal Server Error");
    }
  },

  deleteUser: async (req, res) => {
    try {
      const id = req.params.id;
      const success = await usersModel.deleteUser(id);
      if (success) {
        return sendResponse(res, 200, true, "User deleted");
      } else {
        return sendResponse(res, 404, false, "User not found");
      }
    } catch (err) {
      console.error(err);
      return sendResponse(res, 500, false, "Internal Server Error");
    }
  },
};
