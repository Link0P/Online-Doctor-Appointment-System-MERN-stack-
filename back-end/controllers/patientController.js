const User = require("../models/User");

// Get all patients
exports.getAllPatients = async (req, res) => {
  const patients = await User.find({ role: "patient" }).select("-password");
  res.json(patients);
};
