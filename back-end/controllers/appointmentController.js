const Appointment = require("../models/Appointment");
const User = require("../models/User");

// Create appointment
exports.createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    const patientId = req.user.id;

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      date,
      time
    });

    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get appointments for logged-in patient
exports.getPatientAppointments = async (req, res) => {
  const appointments = await Appointment.find({ patient: req.user.id }).populate("doctor", "name specialization");
  res.json(appointments);
};

// Get appointments for logged-in doctor
exports.getDoctorAppointments = async (req, res) => {
  const appointments = await Appointment.find({ doctor: req.user.id }).populate("patient", "name");
  res.json(appointments);
};
