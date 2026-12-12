const http = require("http");
const authRoutes = require("./routes/authRoutes");
const slotRoutes = require("./routes/slotRoutes");

function parseJsonBody(req, callback) {
  let rawData = "";

  req.on("data", function (chunk) {
    rawData = rawData + chunk;
  });

  req.on("end", function () {
    if (!rawData) {
      callback(null, {});
      return;
    }
    try {
      const parsed = JSON.parse(rawData);
      callback(null, parsed);
    } catch (err) {
      callback(err, null);
    }
  });
}

const server = http.createServer(function (req, res) {
  const urlObj = new URL(req.url, "http://localhost:3000");
  const pathname = urlObj.pathname;

  parseJsonBody(req, function (err, parsedBody) {
    if (err) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "JSON invalide dans la requête" }));
      return;
    }

    req.body = parsedBody;

    if (authRoutes.handleAuthRoutes(req, res, pathname)) {
      return;
    }

    if (slotRoutes.handleSlotRoutes(req, res, pathname)) {
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route introuvable" }));
  });
});

const PORT = 3000;
server.listen(PORT, function () {
  console.log("Serveur Node.js démarré sur http://localhost:" + PORT);
});