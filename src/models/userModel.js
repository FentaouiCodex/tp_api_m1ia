const users = [];
const tokens = {};
let nextUserId = 1;
let nextTokenNumber = 1;

function findUserByEmail(email) {
  return users.find(function (u) {
    return u.email === email;
  });
}

function createUser(name, email, password) {
  const user = {
    id: nextUserId,
    name: name,
    email: email,
    password: password
  };
  nextUserId = nextUserId + 1;
  users.push(user);
  return user;
}

function createToken(userId) {
  const token = "tok-" + nextTokenNumber;
  nextTokenNumber = nextTokenNumber + 1;
  tokens[token] = userId;
  return token;
}

function getUserIdFromToken(token) {
  return tokens[token] || null;
}

module.exports = {
  findUserByEmail: findUserByEmail,
  createUser: createUser,
  createToken: createToken,
  getUserIdFromToken: getUserIdFromToken
};