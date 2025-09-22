// models/User.js
const mongoose = require("../db");

const userSchema = new mongoose.Schema({
  name: String,
  city: String,
});

module.exports = mongoose.model("User", userSchema);
