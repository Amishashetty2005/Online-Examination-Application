const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  subjectCode: String,
  batch: String,

  // 🔥 IMPORTANT → store FULL datetime
  startTime: Date,
  endTime: Date,
});

module.exports = mongoose.model("Schedule", scheduleSchema);