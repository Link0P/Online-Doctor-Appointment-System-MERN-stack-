const User = require("../models/User");

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  const doctors = await User.find({ role: "doctor" }).select("-password");
  res.json(doctors);
};
