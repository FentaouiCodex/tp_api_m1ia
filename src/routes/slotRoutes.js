const authMiddleware = require("../middlewares/authMiddleware");
const slotController = require("../controllers/slotController");

function handleSlotRoutes(req, res, pathname) {
  if (req.method === "GET" && pathname === "/slots") {
    authMiddleware.checkAuth(req, res, function () {
      slotController.listSlots(req, res);
    });
    return true;
  }

  const bookMatch = pathname.match(/^\/slots\/([^/]+)\/book$/);
  if (req.method === "POST" && bookMatch) {
    const idParam = bookMatch[1];
    authMiddleware.checkAuth(req, res, function () {
      slotController.bookSlot(req, res, idParam);
    });
    return true;
  }

  return false;
}

module.exports = {
  handleSlotRoutes: handleSlotRoutes
};