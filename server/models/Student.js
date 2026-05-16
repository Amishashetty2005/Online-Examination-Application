const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  userId: String,
  password: String,
  batch: String,
  isFirstLogin: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Student", studentSchema);