const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
  name: String,
  city: String,
  courses: [String],
  cutoff: Object,
  facilities: [String],
});

module.exports = mongoose.model("College", CollegeSchema);
