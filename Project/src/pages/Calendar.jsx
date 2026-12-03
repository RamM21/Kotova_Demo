import data from "../assets/data.json";
import Employee from "./Employee";
import Admin from "./Admin";

//Kirjautumisen jälkeen näytetään admin tai employee sivu käyttäjä tietojen perusteella
export default function Calendar() {
  const userId = parseInt(
    localStorage.getItem("user_ID")
  );

  const currentUser = data.users.find(
    (user) => user.id === userId
  );

  if (!currentUser) {
    return <h2>Käyttäjää ei löytynyt</h2>;
  }

  return currentUser.role === "admin"
    ? <Admin />
    : <Employee />;
}