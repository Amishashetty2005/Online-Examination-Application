const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  email: String,
  password: String,
  employeeId: String,
});

module.exports = mongoose.model("Admin", adminSchema);