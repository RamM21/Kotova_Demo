import data from "../assets/data.json";
import "../styles/admin.css";

export default function Admin() {
  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      <div className="admin-card">
        Käyttäjiä: {data.users.length}
      </div>

      <div className="admin-card">
        Työvuoroja: {data.calendar.length}
      </div>
    </div>
  );
}