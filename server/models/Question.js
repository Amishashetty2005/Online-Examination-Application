const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionNumber: String,
  question: String,
  optionA: String,
  optionB: String,
  optionC: String,
  optionD: String,
  correctAnswer: String,
  subject: String,
});

module.exports = mongoose.model("Question", questionSchema);