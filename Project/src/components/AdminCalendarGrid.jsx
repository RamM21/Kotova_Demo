export default function AdminCalendarGrid({
  currentDate,
  shifts,
  setShifts,
  setSelectedDate,
}) {

  //Tehdään kalenteri näkymään tarvittavat tiedot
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

  if (startOffset < 0) startOffset = 6;

  const prevMonthDays = new Date(
    year,
    month,
    0
  ).getDate();

  const cells = [];

  for (let i = startOffset; i > 0; i--) {
    cells.push({
      day: prevMonthDays - i + 1,
      currentMonth: false,
    });
  }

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

  return (
  <>
    {/*Lisätään viikon päivät kalenteriin*/}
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
    {/*Luodaan kalenterimainen grid oikeilla tiedoilla*/}
    <div className="calendar-grid">
      {cells.map((cell, index) => {
        let dayShifts = [];
        let dateString = "";

        if (cell.currentMonth) {
          dateString = `${year}-${String(
            month + 1
          ).padStart(2, "0")}-${String(
            cell.day
          ).padStart(2, "0")}`;

          dayShifts = shifts.filter(
            (shift) =>
              shift.date === dateString
          );
        }
        //Luodaan päivä ja näytetään vuoron tiedot jos päivälle lisätty vuoroja
        return (
          <div
            key={index}
            className={`calendar-day ${
              !cell.currentMonth
                ? "outside-month"
                : ""
            }`}
            onClick={() => {
              if (cell.currentMonth) {
                setSelectedDate(dateString);
              }
            }}
          >
            <div className="day-number">
              {cell.day}
            </div>

            {dayShifts
              .slice(0, 3)
              .map((shift) => (
                <div
                  key={shift.id}
                  className="shift-row"
                >
                  <div>
                    {shift.name}
                  </div>
                  <div>
                    {shift.hours}
                  </div>
                </div>
              ))}

            {dayShifts.length > 3 && (
              <div className="more-shifts">
                +
                {dayShifts.length - 3}
                {" "}lisää
              </div>
            )}
          </div>
        );
      })}
    </div>
  </>
);
}