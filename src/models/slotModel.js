// Créneaux prédéfinis en mémoire
const slots = [
  { id: 1, label: "08:00 - 09:00", bookedBy: null },
  { id: 2, label: "09:00 - 10:00", bookedBy: null },
  { id: 3, label: "10:00 - 11:00", bookedBy: null },
  { id: 4, label: "14:00 - 15:00", bookedBy: null }
];

function getSlots() {
  return slots.map(function (slot) {
    return {
      id: slot.id,
      label: slot.label,
      available: slot.bookedBy === null,
      bookedBy: slot.bookedBy
    };
  });
}

function findSlotById(id) {
  return slots.find(function (slot) {
    return slot.id === id;
  }) || null;
}

function reserveSlot(slotId, userId) {
  const slot = findSlotById(slotId);
  if (!slot) {
    return { error: "NOT_FOUND" };
  }
  if (slot.bookedBy !== null) {
    return { error: "ALREADY_BOOKED" };
  }
  slot.bookedBy = userId;
  return { slot: slot };
}

module.exports = {
  getSlots: getSlots,
  findSlotById: findSlotById,
  reserveSlot: reserveSlot
};