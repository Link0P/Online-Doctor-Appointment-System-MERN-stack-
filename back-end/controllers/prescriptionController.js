// back-end/controllers/prescriptionController.js
const Prescription = require("../models/Prescription");

// ✅ Add a prescription
exports.addPrescription = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Only doctors can add prescriptions" });
    }

    const { patientId, medicine } = req.body;
    if (!patientId || !medicine) {
      return res.status(400).json({ message: "patientId and medicine are required" });
    }

    // Create prescription
    const created = await Prescription.create({
      patient: patientId,
      doctor: req.user.id,
      medicine,
    });

    // Populate patient & doctor info before sending response
    const prescription = await Prescription.findById(created._id)
      .populate("patient", "name")
      .populate("doctor", "name");

    res.status(201).json(prescription);
  } catch (err) {
    console.error("addPrescription error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get prescriptions for logged-in user (patient or doctor)
exports.getMyPrescriptions = async (req, res) => {
  try {
    const filter =
      req.user.role === "doctor"
        ? { doctor: req.user.id }
        : { patient: req.user.id };

    const prescriptions = await Prescription.find(filter)
      .populate("patient", "name")
      .populate("doctor", "name");

    res.json(prescriptions);
  } catch (err) {
    console.error("getMyPrescriptions error:", err);
    res.status(500).json({ error: err.message });
  }
};
