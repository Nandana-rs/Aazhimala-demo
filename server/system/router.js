const fs = require("fs");
const path = require("path");

function registerRoutes(app) {
  const routesPath = path.join(__dirname, "../application/config/routes.json");
  const routes = JSON.parse(fs.readFileSync(routesPath, "utf8"));

  for (const [route, handlerPath] of Object.entries(routes)) {
    const [method, url] = route.split(" ");
    const [controllerFile, functionName] = handlerPath.split("@");

    const controller = require(`../application/controllers/${controllerFile}`);
    if (typeof controller[functionName] === "function") {
      app[method.toLowerCase()](url, controller[functionName]);
    } else {
      console.error(`Handler ${functionName} not found in ${controllerFile}`);
    }
  }
}

module.exports = registerRoutes;
