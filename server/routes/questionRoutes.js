const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

router.get("/", async (req, res) => {
  try {
    const { subject } = req.query;

    let query = {};

    if (subject) {
      query.subject = subject;
    }

    const questions = await Question.find(query);

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching questions" });
  }
});

module.exports = router;