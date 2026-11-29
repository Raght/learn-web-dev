import { useState, useEffect } from "react";
import { fetchSlots } from "../api";

export default function TimeSlotsCard({
  selectedTime,
  selectedDay,
  selectedMonth,
  selectedYear,
  handleSelectTime,
}) {
  const [timeSlots, setTimeSlots] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    if (!selectedDay) return;

    async function loadTimeSlots() {
      try {
        setError(null);
        const data = await fetchSlots({
          day: selectedDay,
          month: selectedMonth,
          year: selectedYear,
        });
        setTimeSlots(data.slots);
      } catch (err) {
        setError(`Error loading time slots: ${err}`);
      } finally {
        setLoading(false);
      }
    }
    loadTimeSlots();
  }, [selectedDay, selectedMonth, selectedYear]);

  if (!selectedDay) {
    return (
      <div className="time-slots-card">
        <div className="time-slots-title">Доступное время</div>
        <div className="time-slots-grid">
          {loading ? (
            <p className="time-slots-fallback-msg">Загрузка...</p>
          ) : (
            <p className="time-slots-fallback-msg">
              Выберите день записи
            </p>
          )}
        </div>
      </div>
    );
  }

  const activeTimeSlotId =
    selectedTime && timeSlots.findIndex((slot) => slot.time === selectedTime);

  return (
    <div className="time-slots-card">
      <div className="time-slots-title">Доступное время</div>

      <div className="time-slots-grid">
        {loading ? (
          <p className="time-slots-fallback-msg">Загрузка...</p>
        ) : error ? (
          <p className="time-slots-fallback-msg">{error}</p>
        ) : (
          timeSlots.map((cell, id) => {
            return (
              <div
                key={cell.time}
                className={`time-slots-item ${!cell.available ? "disabled" : activeTimeSlotId === id && "active"}`}
                onClick={
                  !cell.available || activeTimeSlotId === id
                    ? undefined
                    : () => handleSelectTime(timeSlots[id].time)
                }
              >
                {cell.time}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
