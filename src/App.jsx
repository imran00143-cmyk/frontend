import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Welcome from "./pages/Welcome";
import Patients from "./pages/Patients";
import Equipment from "./pages/Equipment";
import EquipmentForm from "./pages/EquipmentForm";
import Rentals from "./pages/Rentals";
import Returns from "./pages/Returns";
import Summary from "./pages/Summary";
import Khidmat from "./pages/Khidmat";
import Login from "./pages/Login";   // 👈 Add this

function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages (no sidebar) */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />   {/* 👈 Sign In route */}
        <Route path="/khidmat" element={<Khidmat />} />

        {/* Protected pages (with sidebar layout) */}
        <Route element={<Layout />}>
          <Route path="/patients" element={<Patients />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/rentals" element={<Rentals />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/summary" element={<Summary />} />
	  <Route path="/equipment/new" element={<EquipmentForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
