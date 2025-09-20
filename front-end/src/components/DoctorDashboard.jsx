import { useState, useEffect } from "react";
import API from "../api.js";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescribeFor, setPrescribeFor] = useState(null); // appointment id currently prescribing
  const [medicineInput, setMedicineInput] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await API.get("/appointments/doctor");
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments", err);
      }
    };
    fetchAppointments();
  }, []);

  // Delete appointment (existing)
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await API.delete(`/appointments/${id}`);
      setAppointments((prev) => prev.filter((a) => a._id !== id));
      alert("Appointment deleted");
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  // Start prescribing for an appointment
  const openPrescribe = (appt) => {
    setPrescribeFor(appt);
    setMedicineInput("");
  };

  // Submit prescription
  const handlePrescribe = async () => {
  try {
    const payload = {
      // if patient is populated object → use patient._id
      // else if it's just an ID string → use patient directly
      patientId: prescribeFor.patient._id ? prescribeFor.patient._id : prescribeFor.patient,
      medicine: medicineInput,
    };

    await API.post("/prescriptions", payload);
    alert("Prescription added!");
    setMedicineInput("");
    setPrescribeFor(null);
  } catch (err) {
    console.error("Prescription error:", err.response?.data || err.message);
    alert(`Failed to add prescription: ${err.response?.data?.error || err.message}`);
  }
};

  return (
    <div className="dashboard">
      <h2>Doctor Dashboard</h2>
      <h3>Appointments</h3>
      <ul style={{ color: "black" }}>
        {appointments.length ? appointments.map((app) => (
          <li key={app._id} style={{ marginBottom: 12, background: "#fff", padding: 12, borderRadius: 8 }}>
            <div><strong>Patient:</strong> {app.patient?.name || app.patient}</div>
            <div><strong>Date:</strong> {app.date}</div>
            <div><strong>Time:</strong> {app.time}</div>

            <div style={{ marginTop: 8 }}>
              <button onClick={() => handleDelete(app._id)} style={{ marginRight: 8, background: "red", color: "#fff" }}>
                Delete
              </button>

              <button onClick={() => openPrescribe(app)} style={{ background: "#2ecc71", color: "#fff" }}>
                Prescribe
              </button>
            </div>

            {prescribeFor && prescribeFor._id === app._id && (
              <div style={{ marginTop: 10 }}>
                <input
                  type="text"
                  placeholder="Medicine, dosage, instructions..."
                  value={medicineInput}
                  onChange={(e) => setMedicineInput(e.target.value)}
                  style={{ width: "100%", padding: 8, marginBottom: 6 }}
                />
                <div>
                  <button onClick={handlePrescribe} style={{ marginRight: 8 }}>Submit</button>
                  <button onClick={() => setPrescribeFor(null)}>Cancel</button>
                </div>
              </div>
            )}
          </li>
        )) : <p>No appointments</p>}
      </ul>
    </div>
  );
};

export default DoctorDashboard;
