const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: String,
  desc: String,
  content: String,
  image: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Blog", blogSchema);