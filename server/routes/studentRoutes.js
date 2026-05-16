const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

/* ===== LOGIN ===== */
router.post("/login", async (req, res) => {
  try {
    const { userId, password } = req.body;

    const student = await Student.findOne({ userId });

    if (!student) {
      return res.status(400).json({ message: "User not found" });
    }

    if (student.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      userId: student.userId,
      isFirstLogin: student.isFirstLogin,
      batch: student.batch, // ✅ IMPORTANT for scheduling
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;