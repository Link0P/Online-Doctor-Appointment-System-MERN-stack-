const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  medicine: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Prescription", prescriptionSchema);
