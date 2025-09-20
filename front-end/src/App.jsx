import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import PatientDashboard from "./components/PatientDashboard.jsx";
import DoctorDashboard from "./components/DoctorDashboard.jsx";
import "./App.css";
function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <Router>
      <Navbar setUser={setUser} user={user} />
      <Routes>
        {/* Login route */}
        <Route
          path="/login"
          element={
            user ? (
              user.role === "patient" ? <Navigate to="/patient" /> : <Navigate to="/doctor" />
            ) : (
              <Login setUser={setUser} />
            )
          }
        />

        {/* Register route */}
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/patient"
          element={user?.role === "patient" ? <PatientDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/doctor"
          element={user?.role === "doctor" ? <DoctorDashboard /> : <Navigate to="/login" />}
        />

        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
