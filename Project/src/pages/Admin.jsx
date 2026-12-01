import { useState } from "react";
import data from "../assets/data.json";

import CalendarHeader from "../components/CalendarHeader";
import AdminCalendarGrid from "../components/AdminCalendarGrid";
import DayDetailsModal from "../components/DayDetailsModal";

import "../styles/admin.css";

export default function Admin() {
  const [currentDate, setCurrentDate] = useState(
    new Date()
  );

  const [selectedDate, setSelectedDate] =
    useState(null);

  return (
    <div className="calendar-container">
      <CalendarHeader
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
      />

      <AdminCalendarGrid
        currentDate={currentDate}
        shifts={data.calendar}
        setSelectedDate={setSelectedDate}
      />

      <DayDetailsModal
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
    </div>
  );
}