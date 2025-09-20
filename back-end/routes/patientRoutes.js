const router = require("express").Router();
const { getAllPatients } = require("../controllers/patientController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getAllPatients);

module.exports = router;
