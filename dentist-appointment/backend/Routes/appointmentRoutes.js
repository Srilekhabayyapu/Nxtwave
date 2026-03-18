const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// ✅ POST → Create appointment
router.post("/", async (req, res) => {
  try {
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();
    res.json({ message: "Appointment created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET → Fetch all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;