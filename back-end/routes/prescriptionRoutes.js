const router = require("express").Router();
const { addPrescription, getMyPrescriptions } = require("../controllers/prescriptionController");
const authMiddleware = require("../middleware/authMiddleware");

// Add prescription (doctor only)
router.post("/", authMiddleware, addPrescription);

// Get prescriptions (doctor sees own issued, patient sees own received)
router.get("/my", authMiddleware, getMyPrescriptions);

module.exports = router;
