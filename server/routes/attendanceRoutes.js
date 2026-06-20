const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");


// CREATE Attendance
router.post("/", async (req, res) => {
  try {
    const attendance = await Attendance.create(
      req.body
    );

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// READ All Attendance
router.get("/", async (req, res) => {
  try {
    const attendance = await Attendance.find();

    res.json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// READ One Attendance Record
router.get("/:id", async (req, res) => {
  try {
    const attendance = await Attendance.findById(
      req.params.id
    );

    res.json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// UPDATE Attendance
router.put("/:id", async (req, res) => {
  try {
    const attendance =
      await Attendance.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE Attendance
router.delete("/:id", async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;