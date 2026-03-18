const express = require("express");
const router = express.Router();
const Dentist = require("../Models/Dentist");

// ✅ GET → Fetch all dentists
router.get("/", async (req, res) => {
  try {
    const dentists = await Dentist.find();
    res.json(dentists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST → Add dentist
router.post("/", async (req, res) => {
  try {
    const newDentist = new Dentist(req.body);
    await newDentist.save();
    res.json(newDentist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;