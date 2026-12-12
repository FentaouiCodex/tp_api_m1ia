const userModel = require("../models/userModel ");

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function register(req, res) {
  const body = req.body || {};
  const name = body.name;
  const email = body.email;
  const password = body.password;

  if (!name || !email || !password) {
    sendJson(res, 400, { message: "Veuillez renseigner name, email et password" });
    return;
  }

  const existingUser = userModel.findUserByEmail(email);
  if (existingUser) {
    sendJson(res, 409, { message: "Cet email existe déjà" });
    return;
  }

  const newUser = userModel.createUser(name, email, password);
  sendJson(res, 201, {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  });
}

function login(req, res) {
  const body = req.body || {};
  const email = body.email;
  const password = body.password;

  if (!email || !password) {
    sendJson(res, 400, { message: "Veuillez renseigner email et password" });
    return;
  }

  const user = userModel.findUserByEmail(email);
  if (!user || user.password !== password) {
    sendJson(res, 401, { message: "Email ou mot de passe incorrect" });
    return;
  }

  const token = userModel.createToken(user.id);
  sendJson(res, 200, {
    token: token,
    userId: user.id
  });
}

module.exports = {
  register: register,
  login: login
};