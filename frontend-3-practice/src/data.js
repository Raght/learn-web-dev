const today = new Date();

const RESERVATIONS = [
  {
    date: "23-10-2026",
    reservedTimeSlots: ["11:00", "13:00"],
  },
  {
    date: "24-10-2026",
    reservedTimeSlots: ["10:00", "11:00", "13:00", "18:00", "20:00"]
  }
];
export { RESERVATIONS, today };