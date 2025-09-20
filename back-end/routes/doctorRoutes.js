const router = require("express").Router();
const { getAllDoctors } = require("../controllers/doctorController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getAllDoctors);

module.exports = router;
