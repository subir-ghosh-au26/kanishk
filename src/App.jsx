import { Routes, Route } from "react-router-dom";
import StyledQR from "./components/StyledQR";
import ProfileCard from "./pages/ProfileCard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StyledQR />} />
      <Route path="/profile" element={<ProfileCard />} />
    </Routes>
  );
}
