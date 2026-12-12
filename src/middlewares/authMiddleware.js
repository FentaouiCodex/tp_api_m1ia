const userModel = require("../models/userModel ");

function checkAuth(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    res.writeHead(401, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Authentification requise : token absent" }));
    return;
  }

  let token = authHeader;
  if (authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7);
  }

  const userId = userModel.getUserIdFromToken(token);
  if (!userId) {
    res.writeHead(401, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Token invalide" }));
    return;
  }

  req.userId = userId;
  next();
}

module.exports = {
  checkAuth: checkAuth
};