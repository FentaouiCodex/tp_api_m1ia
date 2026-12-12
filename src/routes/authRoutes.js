const authController = require("../controllers/authController");

function handleAuthRoutes(req, res, pathname) {
  if (req.method === "POST" && pathname === "/auth/register") {
    authController.register(req, res);
    return true;
  }

  if (req.method === "POST" && pathname === "/auth/login") {
    authController.login(req, res);
    return true;
  }

  return false;
}

module.exports = {
  handleAuthRoutes: handleAuthRoutes
};