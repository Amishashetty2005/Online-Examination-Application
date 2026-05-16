const Student = require("../models/Student");

// ================= LOGIN =================
const studentLogin = async (req, res) => {
  try {
    const { userId, password } = req.body;

    const student = await Student.findOne({ userId });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.password !== password) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    res.json({
      message: "Login successful",
      isFirstLogin: student.isFirstLogin,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// ================= CHANGE PASSWORD =================
const changePassword = async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;

    const student = await Student.findOne({ userId });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    if (student.password !== oldPassword) {
      return res.status(400).json({
        message: "Old password is incorrect",
      });
    }

    student.password = newPassword;
    student.isFirstLogin = false;

    await student.save();

    res.json({
      message: "Password updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Password update failed",
    });
  }
};

module.exports = {
  studentLogin,
  changePassword,
};