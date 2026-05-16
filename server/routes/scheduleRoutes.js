const express = require("express");
const router = express.Router();

const Schedule = require("../models/Schedule");
const Student = require("../models/Student");


// =========================
// 🔹 CREATE SCHEDULE
// =========================
router.post("/add", async (req, res) => {
  try {
    const { subjectCode, batch, date, startTime, endTime } = req.body;

    // 🔥 Convert to FULL datetime
    const startDateTime = new Date(`${date}T${startTime}:00`);
    const endDateTime = new Date(`${date}T${endTime}:00`);

    const schedule = new Schedule({
      subjectCode,
      batch,
      startTime: startDateTime,
      endTime: endDateTime,
    });

    await schedule.save();

    res.json({ message: "Schedule added successfully ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error adding schedule" });
  }
});


// =========================
// 🔹 CHECK IF EXAM IS ACTIVE
// =========================
router.get("/check/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const student = await Student.findOne({ userId });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const now = new Date();

    console.log("NOW:", now);
    console.log("STUDENT BATCH:", student.batch);

    const schedule = await Schedule.findOne({
      batch: student.batch,
      startTime: { $lte: now },
      endTime: { $gte: now },
    });

    console.log("FOUND SCHEDULE:", schedule);

    if (!schedule) {
      return res.json({
        allowed: false,
        message: "No active exam now",
      });
    }

    return res.json({
      allowed: true,
      subjectCode: schedule.subjectCode,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error checking schedule" });
  }
});

router.get("/all", async (req, res) => {
  try {
    const schedules = await Schedule.find();

    res.json(schedules);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error fetching schedules",
    });
  }
});

module.exports = router;