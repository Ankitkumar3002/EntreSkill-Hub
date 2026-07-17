const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  label: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Skill", skillSchema);
