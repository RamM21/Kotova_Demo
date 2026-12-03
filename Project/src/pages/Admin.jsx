import { useState } from "react";
import data from "../assets/data.json";

import CalendarHeader from "../components/CalendarHeader";
import AdminCalendarGrid from "../components/AdminCalendarGrid";
import DayDetailsModal from "../components/DayDetailsModal";

import "../styles/admin.css";

//Admin sivu näkee kalenterin tapaisen sivun jossa päivittäiset työvuorot näkyvät
export default function Admin() {
  const [currentDate, setCurrentDate] = useState(
    new Date()
  );

  const [selectedDate, setSelectedDate] = useState(null);

  const [shifts, setShifts] = useState(
    data.calendar
  );

  return (
    <div className="calendar-container">
      <CalendarHeader
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
      />

      <AdminCalendarGrid
        currentDate={currentDate}
        shifts={shifts}
        setShifts={setShifts}
        setSelectedDate={setSelectedDate}
      />

      <DayDetailsModal
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        shifts={shifts}
        setShifts={setShifts}
      />
    </div>
  );
}