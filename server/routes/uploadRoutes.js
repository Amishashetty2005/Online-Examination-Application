const express = require("express");
const router = express.Router();
const multer = require("multer");
const XLSX = require("xlsx");

const Student = require("../models/Student");
const Question = require("../models/Question");
const sendEmail = require("../utils/sendEmail");

// File upload config
const upload = multer({ dest: "uploads/" });

/* ===== UPLOAD STUDENTS ===== */
router.post("/students", upload.single("file"), async (req, res) => {
  try {
    console.log("FILE:", req.file);

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = XLSX.readFile(req.file.path);

    const data = XLSX.utils.sheet_to_json(
      workbook.Sheets[workbook.SheetNames[0]]
    );

    const students = data.map((row) => ({
      name: row.Name,
      email: row.EmailID,
      userId: row.UserID,
      password: row.Password,
      batch: row.batch,
      isFirstLogin: true,
    }));

    await Student.insertMany(students);

    res.json({ message: "Students uploaded successfully" });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "Student upload failed" });
  }
});

/* ===== UPLOAD QUESTIONS ===== */
router.post("/questions", upload.single("file"), async (req, res) => {
  try {
    console.log("FILE:", req.file);

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = XLSX.readFile(req.file.path);

    const data = XLSX.utils.sheet_to_json(
      workbook.Sheets[workbook.SheetNames[0]]
    );

    const questions = data.map((row) => ({
      questionNumber: row["Question Number"],
      question: row.Question,
      optionA: row["Option A"],
      optionB: row["Option B"],
      optionC: row["Option C"],
      optionD: row["Option D"],
      correctAnswer: row["Correct Answer (Option E)"],
      subject: subjectCode,
    }));

    await Question.insertMany(questions);

    res.json({ message: "Questions uploaded successfully" });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: "Question upload failed" });
  }
});

module.exports = router;