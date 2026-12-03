export default function CalendarHeader({
  currentDate,
  setCurrentDate,
}) {
  //Tehdään kalenteri näkymään tarvittavat tiedot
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

  //Funktio muuttamaan viimekuukauden näkymään
  const previousMonth = () => {
    setCurrentDate(
      new Date(year, month - 1, 1)
    );
  };
  //Funktio muuttamaan seuraavan kuukauden näkymään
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