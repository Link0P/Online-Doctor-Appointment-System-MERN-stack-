import { useEffect, useState } from "react";
import API from "../api.js";

const PrescriptionList = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("/prescriptions/my");
        setPrescriptions(res.data);
      } catch (err) {
        console.error("Error fetching prescriptions", err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <p>Loading prescriptions...</p>;
  if (!prescriptions.length) return <p>No prescriptions found.</p>;

  return (
    <div>
      <h3>Prescriptions</h3>
      <ul>
        {prescriptions.map((p) => (
          <li key={p._id} style={{ marginBottom: 10, background: "#fff", padding: 10, borderRadius: 8 }}>
            <div><strong>Date:</strong> {new Date(p.date).toLocaleString()}</div>
            <div><strong>Medicine:</strong> {p.medicine}</div>
            {p.patient && <div><strong>Patient:</strong> {p.patient.name}</div>}
            {p.doctor && <div><strong>Doctor:</strong> {p.doctor.name}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PrescriptionList;
