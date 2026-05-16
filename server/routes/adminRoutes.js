const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

// 🔐 Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("LOGIN TRY:", email, password); // 👈 DEBUG

    const admin = await Admin.findOne({ email });

    console.log("FOUND ADMIN:", admin); // 👈 DEBUG

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    if (admin.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({ message: "Login successful" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;