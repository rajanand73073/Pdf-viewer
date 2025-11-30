import {  Route, Routes } from "react-router-dom";
import Homepage from "./HomePage/Homepage.jsx";
import Dashboard from "./Dashboard/Dashboard.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/pdf-dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;


