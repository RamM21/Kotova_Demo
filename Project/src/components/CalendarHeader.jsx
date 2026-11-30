export default function CalendarHeader({
  currentDate,
  setCurrentDate,
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "Tammikuu",
    "Helmikuu",
    "Maaliskuu",
    "Huhtikuu",
    "Toukokuu",
    "Kesäkuu",
    "Heinäkuu",
    "Elokuu",
    "Syyskuu",
    "Lokakuu",
    "Marraskuu",
    "Joulukuu",
  ];

  const previousMonth = () => {
    setCurrentDate(
      new Date(year, month - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(year, month + 1, 1)
    );
  };

  return (
    <div className="calendar-header">
      <button onClick={previousMonth}>
        ←
      </button>

      <h2>
        {monthNames[month]} {year}
      </h2>

      <button onClick={nextMonth}>
        →
      </button>
    </div>
  );
}