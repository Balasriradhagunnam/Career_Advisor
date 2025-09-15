const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

// Import Models (if needed directly here)
const College = require("./models/College");
const Scholarship = require("./models/Scholarship");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Import routes
const userRoutes = require("./routes/userRoutes");
const collegeRoutes = require("./routes/collegeRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");

// Use routes
app.use("/api/users", userRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/scholarships", scholarshipRoutes);

// MongoDB connection (ONLY ONCE)
mongoose
  .connect("mongodb://127.0.0.1:27017/career_advisor")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Default route
app.get("/", (req, res) => {
  res.send("🎓 Career Advisor Backend Running 🚀");
});

// Example: Get Colleges
app.get("/colleges", async (req, res) => {
  const colleges = await College.find();
  res.json(colleges);
});

// Example: Get Scholarships
app.get("/scholarships", async (req, res) => {
  const scholarships = await Scholarship.find();
  res.json(scholarships);
});

// Example: Aptitude Test (Dummy)
app.post("/aptitude", (req, res) => {
  const { answers } = req.body;
  let result = "Arts";
  if (answers.includes("math")) result = "Science";
  if (answers.includes("business")) result = "Commerce";
  res.json({ suggestedStream: result });
});

// Start server (ONLY ONCE)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
