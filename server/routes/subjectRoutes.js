const express = require("express");
const router = express.Router();
const multer = require("multer");
const XLSX = require("xlsx");

const Subject = require("../models/Subject");
const Question = require("../models/Question");

// upload config
const upload = multer({ dest: "uploads/" });

/* ===== ADD SUBJECT + UPLOAD QUESTIONS ===== */
router.post("/add-with-questions", upload.single("file"), async (req, res) => {
  try {
    const { name, code } = req.body;

    if (!name || !code || !req.file) {
      return res.status(400).json({ message: "All fields required" });
    }

    // ✅ 1. Save Subject
    const newSubject = new Subject({ name, code });
    await newSubject.save();

    // ✅ 2. Read Excel
    const workbook = XLSX.readFile(req.file.path);
    const data = XLSX.utils.sheet_to_json(
      workbook.Sheets[workbook.SheetNames[0]]
    );

    // ✅ 3. Map questions with subjectCode
    const questions = data.map((row) => ({
      questionNumber: row["Question Number"],
      question: row.Question,
      optionA: row["Option A"],
      optionB: row["Option B"],
      optionC: row["Option C"],
      optionD: row["Option D"],
      correctAnswer: row["Correct Answer (Option E)"],
      subject: code, // 🔥 KEY LINK
    }));

    // ✅ 4. Save questions
    await Question.insertMany(questions);

    res.json({
      message: "Subject + Questions added successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding subject" });
  }
});

module.exports = router;