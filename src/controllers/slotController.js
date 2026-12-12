const slotModel = require("../models/slotModel");

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function listSlots(req, res) {
  const slots = slotModel.getSlots();
  sendJson(res, 200, slots);
}

function bookSlot(req, res, slotIdParam) {
  const slotId = Number(slotIdParam);

  if (!Number.isInteger(slotId) || slotId <= 0) {
    sendJson(res, 400, { message: "L'identifiant du créneau doit être un entier positif" });
    return;
  }

  const result = slotModel.reserveSlot(slotId, req.userId);

  if (result.error === "NOT_FOUND") {
    sendJson(res, 404, { message: "Créneau non trouvé" });
    return;
  }

  if (result.error === "ALREADY_BOOKED") {
    sendJson(res, 409, { message: "Ce créneau est déjà réservé" });
    return;
  }

  sendJson(res, 200, {
    message: "Créneau réservé avec succès",
    slot: result.slot
  });
}

module.exports = {
  listSlots: listSlots,
  bookSlot: bookSlot
};