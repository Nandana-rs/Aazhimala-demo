const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const config = require("../config/config.json");
const authModel = require("../models/auth.model");
const { sendResponse } = require("../../system/global");

module.exports = {
  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return sendResponse(res, 400, false, "Username and password are required");
      }

      // Fetch user (case-insensitive)
      const user = await authModel.findUserByUsername(username);
      console.log("User from DB:", user);

      if (!user) {
        return sendResponse(res, 401, false, "Invalid username or password");
      }

      // Handle bcrypt & plain passwords
      let passwordValid = false;
      if (user.password && user.password.startsWith("$2a$")) {
        // Compare with hash
        passwordValid = await bcrypt.compare(password, user.password);
      } else {
        // Compare as plain text
        passwordValid = user.password === password;
      }

      if (!passwordValid) {
        return sendResponse(res, 401, false, "Invalid username or password");
      }

      // Get correct user_id field
      const userId = user.id || user.user_id;

      const token = jwt.sign(
        { user_id: userId, access: user.access },
        config.jwtSecret,
        { expiresIn: config.jwtExpiry }
      );

      await authModel.saveAuthToken(userId, token, user.access);

      return sendResponse(res, 200, true, "Login successful", {
        token,
        access: user.access
      });
    } catch (err) {
      console.error("Login error:", err);
      return sendResponse(res, 500, false, "Internal Server Error");
    }
  }
};
