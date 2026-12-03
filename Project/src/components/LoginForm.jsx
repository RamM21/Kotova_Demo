import { useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "../assets/data.json";
import "../styles/main.css";

export default function LoginForm() {

  //Tarvittavat state ja uudelleen ohjaus sisäänkirjautumis sivulla
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //Kirjautumisen käsittely
  const handleLogin = (e) => {
    e.preventDefault();

    const user = data.users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (user) {
      localStorage.setItem(
        "user_ID",
        user.id
      );

      navigate("/calendar");
    } else {
      alert(
        "Virheellinen käyttäjätunnus tai salasana"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Kotova Vuorolista</h1>
        <p>Kirjaudu sisään jatkaaksesi</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Sähköposti"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Salasana"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Kirjaudu
          </button>
        </form>
      </div>
    </div>
  );
}