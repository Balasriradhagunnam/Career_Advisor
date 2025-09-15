const express = require("express");
const router = express.Router();
const Scholarship = require("../models/Scholarship");

// ✅ Add a new scholarship (POST)
router.post("/", async (req, res) => {
  try {
    const newScholarship = new Scholarship(req.body);
    const savedScholarship = await newScholarship.save();
    res.status(201).json(savedScholarship);
  } catch (error) {
    res.status(500).json({ message: "Error saving scholarship", error });
  }
});

// ✅ Get all scholarships (GET)
router.get("/", async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ message: "Error fetching scholarships", error });
  }
});

module.exports = router;
