const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);