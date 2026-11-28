import { useState, useEffect } from "react";
import CalendarCard from "./CalendarCard";
import TimeSlotsCard from "./TimeSlotsCard";
import { today } from "../data";

export default function Calendar({
  setTimeOutput,
  setModalText,
  setIsFooterButtonDisabled,
}) {
  const [{ selectedMonth, selectedYear }, setSelectedMonthYear] = useState({
    selectedMonth: today.getMonth(),
    selectedYear: today.getFullYear(),
  });
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState("");

  function handleSelectMonth(month, year) {
    setSelectedMonthYear({ selectedMonth: month, selectedYear: year });
    setSelectedDay(undefined);
    setSelectedTime(undefined);
    setTimeOutputClear();
  }
  function handleSelectDay(cell) {
    setSelectedDay(cell.day);
    setSelectedTime(undefined);
    setTimeOutputDay(cell.day);
    setIsFooterButtonDisabled(true);
  }
  function handleSelectTime(time) {
    setSelectedTime(time);
    setTimeOutputTime(time);
    setIsFooterButtonDisabled(false);
  }

  function setTimeOutputDay(day) {
    if (!day) return;

    const date = new Date(selectedYear, selectedMonth, day);

    const timeOutput = date
      .toLocaleString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
      .replace(/^./, (l) => l.toUpperCase());

    setTimeOutput(
      <>
        <b>Выбранная дата:&nbsp; &nbsp; &nbsp; &nbsp; </b>
        {timeOutput}
      </>,
    );
  }
  function setTimeOutputTime(time) {
    if (!selectedDay || !time) return;

    const date = new Date(
      selectedYear,
      selectedMonth,
      selectedDay,
      ...time.split(":").map(Number),
    );

    const timeOutput = date
      .toLocaleString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })
      .replace(/^./, (l) => l.toUpperCase())
      .replace(" в ", " • ");

    setTimeOutput(
      <>
        <b>Выбранное время:&nbsp; &nbsp; &nbsp; &nbsp; </b>
        {timeOutput}
      </>,
    );

    const formattedDate = date.toLocaleString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });

    setModalText(`Вы записаны на ${formattedDate}`);
  }
  function setTimeOutputClear() {
    setTimeOutput("");
    setIsFooterButtonDisabled(true);
  }

  useEffect(() => setTimeOutputDay(selectedDay), []);

  return (
    <div className="calendar">
      <CalendarCard
        selectedDay={selectedDay}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        handleSelectDay={handleSelectDay}
        handleSelectMonth={handleSelectMonth}
      />
      <TimeSlotsCard
        key={selectedDay}
        selectedTime={selectedTime}
        selectedDay={selectedDay}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        handleSelectTime={handleSelectTime}
      />
    </div>
  );
}
