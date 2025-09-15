const express = require("express");
const router = express.Router();
const College = require("../models/College");

// ✅ Add a new college (POST)
router.post("/", async (req, res) => {
  try {
    const newCollege = new College(req.body);
    const savedCollege = await newCollege.save();
    res.status(201).json(savedCollege);
  } catch (error) {
    res.status(500).json({ message: "Error saving college", error });
  }
});

// ✅ Get all colleges (GET)
router.get("/", async (req, res) => {
  try {
    const colleges = await College.find();
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ message: "Error fetching colleges", error });
  }
});

module.exports = router;
