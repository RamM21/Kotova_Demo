import { useState } from "react";
import data from "../assets/data.json";

import CalendarHeader from "../components/CalendarHeader";
import CalendarGrid from "../components/CalendarGrid";
import ShiftModal from "../components/ShiftModal";

import "../styles/employee.css";

//Employee sivu joka näyttää työntekijän vuoron tiedot kalenterimaisessa sivussa
export default function Employee() {
  const userId = parseInt(
    localStorage.getItem("user_ID")
  );

  const userCalendar = data.calendar.filter(
    (shift) => shift.user_id === userId
  );

  const [currentDate, setCurrentDate] = useState(
    new Date()
  );

  const [selectedShift, setSelectedShift] =
    useState(null);

  return (
    <div className="calendar-container">
      <CalendarHeader
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
      />

      <CalendarGrid
        currentDate={currentDate}
        shifts={userCalendar}
        setSelectedShift={setSelectedShift}
      />

      <ShiftModal
        selectedShift={selectedShift}
        setSelectedShift={setSelectedShift}
      />
    </div>
  );
}