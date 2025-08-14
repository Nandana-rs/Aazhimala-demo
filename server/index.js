const express = require("express");
const registerRoutes = require("./system/router");
const config = require("./application/config/config.json");
const cors = require('cors'); // ← newly added

const app = express();
app.use(express.json());

app.use(cors()); // ← newly added

// Load routes dynamically
registerRoutes(app);

app.listen(config.port, () => {
  console.log(`${config.appName} running on http://localhost:${config.port}`);
});
