const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Create new user
router.post("/", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ message: "Error saving user", error });
  }
});

// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
});

// ✅ Aptitude Test
router.post("/aptitude", (req, res) => {
  const { answers } = req.body;

  let result = "Arts"; // default
  if (answers.includes("math")) result = "Science";
  else if (answers.includes("business")) result = "Commerce";

  res.json({ suggestedStream: result });
});

module.exports = router;
