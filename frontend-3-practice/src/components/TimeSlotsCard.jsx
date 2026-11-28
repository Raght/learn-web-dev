import { RESERVATIONS } from "../data";

function getSelectableTimeSlots(year, month, day) {
  const dayOfWeek = new Date(year, month, day).getDay();
  if (dayOfWeek === 6 || dayOfWeek === 0) {
    // Если Суббота или Воскресенье
    return [
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
    ];
  } else {
    // Если с Понедельника по Пятницу
    return [
      "9:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
    ];
  }
}

export default function TimeSlotsCard({
  selectedTime,
  selectedDay,
  selectedMonth,
  selectedYear,
  handleSelectTime,
}) {
  if (!selectedDay) {
    return (
      <div className="time-slots-card">
        <div className="time-slots-title">Доступное время</div>
        <div className="time-slots-grid">
          <p className="time-slots-fallback-msg">
            Выберите день записи
          </p>
        </div>
      </div>
    )
  }

  const formattedDate = `${selectedDay}-${selectedMonth + 1}-${selectedYear}`;
  const timeSlots = getSelectableTimeSlots(
    selectedYear,
    selectedMonth,
    selectedDay,
  );
  const selectedDayReservations = RESERVATIONS.find(
    ({ date }) => date === formattedDate,
  );
  const reservedTimeSlots = selectedDayReservations
    ? selectedDayReservations.reservedTimeSlots
    : [];
  
  const activeTimeSlotId = selectedTime && timeSlots.findIndex((slot) => slot === selectedTime);
  
  return (
    <div className="time-slots-card">
      <div className="time-slots-title">Доступное время</div>
      <div className="time-slots-grid">
        {timeSlots.map((timeSlot, id) => {
          const isDisabled = reservedTimeSlots.includes(timeSlot);
          return (
            <div
              key={timeSlot}
              className={`time-slots-item ${isDisabled ? "disabled" : activeTimeSlotId === id && "active"}`}
              onClick={isDisabled || activeTimeSlotId === id ? undefined : () => handleSelectTime(timeSlots[id])}
            >
              {timeSlot}
            </div>
          );
        })}
      </div>
    </div>
  );
}
