export default function AdminCalendarGrid({
  currentDate,
  shifts,
  setSelectedDate,
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const weekdays = [
    "Ma",
    "Ti",
    "Ke",
    "To",
    "Pe",
    "La",
    "Su",
  ];

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    month,
    1
  );

  let startOffset = firstDay.getDay() - 1;

  if (startOffset < 0) {
    startOffset = 6;
  }

  const prevMonthDays = new Date(
    year,
    month,
    0
  ).getDate();

  const cells = [];

  // Edellisen kuukauden päivät
  for (let i = startOffset; i > 0; i--) {
    cells.push({
      day: prevMonthDays - i + 1,
      currentMonth: false,
    });
  }

  // Nykyinen kuukausi
  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {
    cells.push({
      day,
      currentMonth: true,
    });
  }

  // Täytetään 6 viikkoa
  while (cells.length < 42) {
    cells.push({
      day:
        cells.length -
        daysInMonth -
        startOffset +
        1,
      currentMonth: false,
    });
  }

  const today = new Date();

  return (
    <>
      <div className="weekdays">
        {weekdays.map((day) => (
          <div
            key={day}
            className="weekday"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {cells.map((cell, index) => {
          let dayShifts = [];
          let dateString = null;

          if (cell.currentMonth) {
            dateString =
              `${year}-${String(
                month + 1
              ).padStart(2, "0")}-${String(
                cell.day
              ).padStart(2, "0")}`;

            dayShifts = shifts.filter(
              (shift) =>
                shift.date === dateString
            );
          }

          const isToday =
            cell.currentMonth &&
            today.getDate() === cell.day &&
            today.getMonth() === month &&
            today.getFullYear() === year;

          return (
            <div
              key={index}
              className={`calendar-day ${
                !cell.currentMonth
                  ? "outside-month"
                  : ""
              } ${isToday ? "today" : ""}`}
              onClick={() =>
                cell.currentMonth &&
                setSelectedDate(dateString)
              }
            >
              <div className="day-number">
                {cell.day}
              </div>

              {dayShifts.length > 0 && (
                <div className="shift-count">
                  {dayShifts.length} vuoroa
                </div>
              )}

              {dayShifts
                .slice(0, 2)
                .map((shift) => (
                  <div
                    key={shift.id}
                    className="shift-card"
                  >
                    {shift.name}
                  </div>
                ))}

              {dayShifts.length > 2 && (
                <div className="more-shifts">
                  +{dayShifts.length - 2} lisää
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}