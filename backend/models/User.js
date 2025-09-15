const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  class: String,
  location: String,
  interests: [String],
  aptitudeResult: String,
});

module.exports = mongoose.model("User", UserSchema);
