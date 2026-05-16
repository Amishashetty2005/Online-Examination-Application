const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  userId: String,
  score: Number,
  total: Number,
  subject: String,
  batch: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model(
  "Result",
  resultSchema
);