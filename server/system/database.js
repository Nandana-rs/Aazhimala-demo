const mysql = require("mysql2/promise");
const dbConfig = require("../application/config/database.json");

const pool = mysql.createPool(dbConfig);

module.exports = pool;
