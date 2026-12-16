// Demo data for the live demo, so visitors can log in and try both portals.
// Runs only when SEED_DEMO_DATA=true, and is safe to run many times:
// - the two demo accounts are created if missing (and kept on the right role)
// - sample students and attendance are added only when those collections are empty
const bcrypt = require("bcrypt");
const User = require("../models/User");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");

const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "demo1234";

const demoAccounts = [
  { name: "Demo Faculty", email: "faculty@demo.com", role: "faculty" },
  { name: "Demo Student", email: "student@demo.com", role: "student" },
];

const sampleStudents = [
  { name: "Maya Johnson", email: "maya.johnson@example.com", course: "Computer Science", age: 20 },
  { name: "Luca Borg", email: "luca.borg@example.com", course: "Computer Science", age: 22 },
  { name: "Aisha Rahman", email: "aisha.rahman@example.com", course: "Data Science", age: 21 },
  { name: "Daniel Novak", email: "daniel.novak@example.com", course: "Software Engineering", age: 23 },
  { name: "Sofia Rossi", email: "sofia.rossi@example.com", course: "Information Technology", age: 19 },
  { name: "Arjun Mehta", email: "arjun.mehta@example.com", course: "Data Science", age: 24 },
];

const sampleAttendance = [
  { studentName: "Maya Johnson", status: "Present" },
  { studentName: "Luca Borg", status: "Present" },
  { studentName: "Aisha Rahman", status: "Late" },
  { studentName: "Daniel Novak", status: "Present" },
  { studentName: "Sofia Rossi", status: "Absent" },
  { studentName: "Arjun Mehta", status: "Present" },
  { studentName: "Maya Johnson", status: "Present" },
  { studentName: "Luca Borg", status: "Excused" },
];

const seedDemoData = async () => {
  for (const account of demoAccounts) {
    const existing = await User.findOne({ email: account.email });

    if (!existing) {
      await User.create({
        ...account,
        password: await bcrypt.hash(DEMO_PASSWORD, 10),
      });
    } else if (existing.role !== account.role) {
      existing.role = account.role;
      await existing.save();
    }
  }

  if ((await Student.countDocuments()) === 0) {
    await Student.insertMany(sampleStudents);
  }

  if ((await Attendance.countDocuments()) === 0) {
    await Attendance.insertMany(sampleAttendance);
  }

  console.log("Demo data ready");
};

module.exports = seedDemoData;
