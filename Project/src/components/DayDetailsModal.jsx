import { useState } from "react";
import data from "../assets/data.json";

export default function DayDetailsModal({
  selectedDate,
  setSelectedDate,
  shifts,
  setShifts,
}) {
  //tehdään tarvittavat tiedot state tilaan
  if (!selectedDate) return null;

  const [employeeId, setEmployeeId] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [startTime, setStartTime] =
    useState("");

  const [endTime, setEndTime] =
    useState("");

  const [showChangeModal,
    setShowChangeModal] =
    useState(false);

  const [selectedShiftForChange,
    setSelectedShiftForChange] =
    useState(null);

  const [newEmployeeId,
    setNewEmployeeId] =
    useState("");

  //Haetaan päivän vuorojen tiedot
  const dayShifts = shifts.filter(
    (shift) => shift.date === selectedDate
  );

  //Vuoroa vaihdettaessa näytetään työntekijöiden kuukausi tunnit
  const getMonthlyHours = (userId) => {
    const selectedMonth =
      selectedDate.slice(0, 7);

    return shifts
      .filter(
        (shift) =>
          shift.user_id === userId &&
          shift.date.startsWith(selectedMonth)
      )
      .reduce((total, shift) => {
        const [start, end] =
          shift.hours.split("-");

        const startDate =
          new Date(`2000-01-01 ${start}`);

        const endDate =
          new Date(`2000-01-01 ${end}`);

        return (
          total +
          (endDate - startDate) /
            (1000 * 60 * 60)
        );
      }, 0)
      .toFixed(1);
  };

  //Vuoron poistamisen käsittely
  const handleDelete = (shiftId) => {
    setShifts((prev) =>
      prev.filter(
        (shift) => shift.id !== shiftId
      )
    );
  };

  //Vuoron lisäämisen käsittely
  const handleAddShift = () => {
    const employee =
      data.users.find(
        (user) =>
          user.id === Number(employeeId)
      );

    if (
      !employee ||
      !startTime ||
      !endTime ||
      !address
    ) {
      alert("Täytä kaikki pakolliset tiedot");
      return;
    }

    const newShift = {
      id: Date.now().toString(),
      date: selectedDate,
      name: employee.name,
      user_id: employee.id,
      address,
      hours: `${startTime}-${endTime}`,
      notes,
    };

    setShifts((prev) => [
      ...prev,
      newShift,
    ]);

    setEmployeeId("");
    setAddress("");
    setNotes("");
    setStartTime("");
    setEndTime("");
    setShowAddForm(false);
  };

  //Vuoron työntekijän vaihdon käsittely
  const handleChangeEmployee = () => {
    const employee =
      data.users.find(
        (user) =>
          user.id === Number(newEmployeeId)
      );

    if (!employee) {
      alert("Valitse työntekijä");
      return;
    }

    setShifts((prev) =>
      prev.map((shift) => {
        if (
          shift.id ===
          selectedShiftForChange.id
        ) {
          return {
            ...shift,
            user_id: employee.id,
            name: employee.name,
          };
        }

        return shift;
      })
    );

    setShowChangeModal(false);
    setSelectedShiftForChange(null);
    setNewEmployeeId("");
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => setSelectedDate(null)}
    >
      <div
        className="modal-content admin-modal"
        onClick={(e) =>
          e.stopPropagation()
        }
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
              <p>
                <strong>
                  Työntekijä:
                </strong>{" "}
                {shift.name}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                }}
              >
                <button
                  className="change-btn"
                  onClick={() => {
                    setSelectedShiftForChange(
                      shift
                    );
                    setShowChangeModal(true);
                  }}
                >
                  Vaihda työntekijä
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(shift.id)
                  }
                >
                  Poista
                </button>
              </div>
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
                <strong>
                  Huomioitavaa:
                </strong>{" "}
                {shift.notes}
              </p>
            </div>
          </div>
        ))}

        <button
          className="add-btn"
          onClick={() =>
            setShowAddForm(!showAddForm)
          }
        >
          + Lisää vuoro
        </button>

        {showAddForm && (
          <div className="add-shift-form">
            <h3>Uusi työvuoro</h3>

            <select
              value={employeeId}
              onChange={(e) =>
                setEmployeeId(
                  e.target.value
                )
              }
            >
              <option
                value=""
                disabled
              >
                Valitse työntekijä
              </option>

              {data.users
                .filter(
                  (user) =>
                    user.role ===
                    "employee"
                )
                .map((user) => (
                  <option
                    key={user.id}
                    value={user.id}
                  >
                    {user.name} (
                    {getMonthlyHours(
                      user.id
                    )}
                    h/kk)
                  </option>
                ))}
            </select>

            <div>Aloitus</div>
            <input
              type="time"
              value={startTime}
              onChange={(e) =>
                setStartTime(
                  e.target.value
                )
              }
            />

            <div>Lopetus</div>
            <input
              type="time"
              value={endTime}
              onChange={(e) =>
                setEndTime(
                  e.target.value
                )
              }
            />

            <div>Osoite</div>
            <input
              type="text"
              value={address}
              onChange={(e) =>
                setAddress(
                  e.target.value
                )
              }
            />

            <div>Lisätiedot</div>
            <textarea
              value={notes}
              onChange={(e) =>
                setNotes(
                  e.target.value
                )
              }
            />

            <button
              className="save-btn"
              onClick={handleAddShift}
            >
              Tallenna
            </button>
          </div>
        )}

        {showChangeModal &&
          selectedShiftForChange && (
            <div className="change-modal">
              <h3>
                Vaihda työntekijä
              </h3>

              <p>
                Nykyinen:
                {" "}
                <strong>
                  {
                    selectedShiftForChange.name
                  }
                </strong>
              </p>

              <select
                value={newEmployeeId}
                onChange={(e) =>
                  setNewEmployeeId(
                    e.target.value
                  )
                }
              >
                <option value="">
                  Valitse työntekijä
                </option>

                {data.users
                  .filter(
                    (user) =>
                      user.role ===
                        "employee" &&
                      user.id !==
                        selectedShiftForChange.user_id
                  )
                  .map((user) => (
                    <option
                      key={user.id}
                      value={user.id}
                    >
                      {user.name} (
                      {getMonthlyHours(
                        user.id
                      )}
                      h/kk)
                    </option>
                  ))}
              </select>

              <button
                className="save-btn"
                onClick={
                  handleChangeEmployee
                }
              >
                Vahvista vaihto
              </button>
            </div>
          )}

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