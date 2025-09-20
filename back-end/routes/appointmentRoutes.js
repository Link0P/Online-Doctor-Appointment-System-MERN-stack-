const router = require("express").Router();
const {
  createAppointment,
  getPatientAppointments,
  getDoctorAppointments,
} = require("../controllers/appointmentController");
const authMiddleware = require("../middleware/authMiddleware");
const Appointment = require("../models/Appointment"); // 👈 needed for delete

// Create appointment
router.post("/", authMiddleware, createAppointment);

// Get appointments for logged-in patient
router.get("/my", authMiddleware, getPatientAppointments);

// Get appointments for doctor
router.get("/doctor", authMiddleware, getDoctorAppointments);

// ✅ Delete appointment by ID
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
