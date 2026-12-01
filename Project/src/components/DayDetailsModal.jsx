import { useState } from "react";
import data from "../assets/data.json";

export default function DayDetailsModal({
  selectedDate,
  setSelectedDate,
}) {
  if (!selectedDate) return null;

  const [showAddForm, setShowAddForm] =
  useState(false);

  const dayShifts = data.calendar.filter(
    (shift) => shift.date === selectedDate
  );

  const handleDelete = (shiftId) => {
    alert(
      `Poista vuoro ${shiftId}\n(Toteutetaan myöhemmin JSON-päivitys)`
    );
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => setSelectedDate(null)}
    >
      <div
        className="modal-content admin-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{selectedDate}</h2>

        <h3>Päivän työvuorot</h3>

        {dayShifts.length === 0 && (
          <p>Ei työvuoroja.</p>
        )}

        {dayShifts.map((shift) => (
          <div
            key={shift.id}
            className="admin-shift-card"
          >
            <div className="shift-header">
              <strong>
                {shift.name}
              </strong>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(shift.id)
                }
              >
                Poista
              </button>
            </div>

            <div className="shift-body">
              <p>
                <strong>Aika:</strong>{" "}
                {shift.hours}
              </p>

              <p>
                <strong>Osoite:</strong>{" "}
                {shift.address}
              </p>

              <p>
                <strong>Huomioitavaa:</strong>{" "}
                {shift.notes}
              </p>
            </div>
          </div>
        ))}

        <h3>Työntekijät</h3>

        <div className="employee-list">
          {data.users
            .filter(user => user.role === "employee")
            .map(user => (
              <div
                key={user.id}
                className="employee-card"
              >
                {user.name}
              </div>
            ))}
        </div>

        <button
          className="add-btn"
          onClick={() =>
            setShowAddForm(!showAddForm)
          }
        >
          + Lisää vuoro
        </button>
        <button
          className="close-btn"
          onClick={() =>
            setSelectedDate(null)
          }
        >
          Sulje
        </button>
      </div>
    </div>
  );
}