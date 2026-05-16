const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const scheduleRoutes = require("./routes/scheduleRoutes");
const resultRoutes = require("./routes/resultRoutes");

const app = express();

// ==============================
// Connect MongoDB
// ==============================
connectDB();

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// Static folder for uploaded files
// ==============================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==============================
// Routes
// ==============================

// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));

// Admin Routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));
app.use("/api/questions", require("./routes/questionRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/schedule", require("./routes/scheduleRoutes"));
app.use("/api/results", resultRoutes);
// ==============================
// Root Route (optional test route)
// ==============================
app.get("/", (req, res) => {
  res.send("Online Examination System Backend Running 🚀");
});

// ==============================
// Start Server
// ==============================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});