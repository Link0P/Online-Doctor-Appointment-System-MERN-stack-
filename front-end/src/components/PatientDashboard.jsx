import { useState, useEffect } from "react";
import API from "../api";
import PrescriptionList from "./PrescriptionList.jsx";
import AppointmentForm from "./AppointmentForm";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch appointments
        const resAppointments = await API.get("/appointments/my");
        setAppointments(resAppointments.data);

        // Fetch prescriptions
        const resPrescriptions = await API.get("/prescriptions/my");
        setPrescriptions(resPrescriptions.data);
      } catch (err) {
        console.error("Error fetching patient data:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2 > <br /> <br /> <br />
        Patient Dashboard</h2>
      <AppointmentForm />

      <h3>My Appointments</h3>
      <ul style={{ color: "black" }}>
        {appointments.map((app) => (
          <li key={app._id}>
            {app.date} {app.time} with Dr. {app.doctor?.name}
          </li>
        ))}
      </ul>

      {/* ****here****: Prescriptions added */}
      <h3>My Prescriptions</h3>
      <ul style={{ color: "black" }}>
        {prescriptions.map((p) => (
          <li key={p._id}>
            Medicine: {p.medicine} <br />
            Prescribed by Dr. {p.doctor?.name} <br />
            Date: {new Date(p.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatientDashboard;
