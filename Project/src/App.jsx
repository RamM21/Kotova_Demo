import Main from "./pages/Main";
import Calendar from "./pages/Calendar";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/calendar" element={<Calendar />} />
    </Routes>
  );
}
