const express = require("express");
const router = express.Router();

const Result = require("../models/Result");

// ==========================
// ADD RESULT
// ==========================
router.post("/add", async (req, res) => {
  try {
    const result = new Result(req.body);

    await result.save();

    res.json({
      message: "Result saved successfully",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error saving result",
    });
  }
});

// ==========================
// GET STUDENT RESULTS
// ==========================
router.get("/:userId", async (req, res) => {
  try {
    const results = await Result.find({
      userId: req.params.userId,
    });

    res.json(results);

  } catch (err) {
    res.status(500).json({
      message: "Error fetching results",
    });
  }
});

// ==========================
// GET ALL RESULTS
// ==========================
router.get("/", async (req, res) => {
  try {
    const results = await Result.find();

    res.json(results);

  } catch (err) {
    res.status(500).json({
     message: "Server error",
    });
  }
});

module.exports = router;