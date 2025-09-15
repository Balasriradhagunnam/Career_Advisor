const mongoose = require("mongoose");

const ScholarshipSchema = new mongoose.Schema({
  name: String,
  eligibleFor: [String],
  lastDate: String,
});

module.exports = mongoose.model("Scholarship", ScholarshipSchema);
