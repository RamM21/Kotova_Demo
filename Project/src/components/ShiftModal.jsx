export default function ShiftModal({
  selectedShift,
  setSelectedShift,
}) {
  //Työvuoron lisäyksen sivu tarvittavilla tiedoilla
  if (!selectedShift) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() =>
        setSelectedShift(null)
      }
    >
      <div
        className="modal-content"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <h2>Työvuoro</h2>

        <p>
          <strong>Päivämäärä:</strong>{" "}
          {selectedShift.date}
        </p>

        <p>
          <strong>Aika:</strong>{" "}
          {selectedShift.hours}
        </p>

        <p>
          <strong>Asiakas:</strong>{" "}
          {selectedShift.name}
        </p>

        <p>
          <strong>Osoite:</strong>{" "}
          {selectedShift.address}
        </p>

        <p>
          <strong>Muistiinpanot:</strong>{" "}
          {selectedShift.notes}
        </p>

        <button
          onClick={() =>
            setSelectedShift(null)
          }
        >
          Sulje
        </button>
      </div>
    </div>
  );
}