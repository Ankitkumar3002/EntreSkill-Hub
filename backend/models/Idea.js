const mongoose = require("mongoose");

const ideaSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  tags: {
    type: [String],
    default: []
  },
  summary: {
    type: String,
    required: true
  },
  roadmap: {
    validation: { type: [String], default: [] },
    skillsTools: { type: [String], default: [] },
    legal: { type: [String], default: [] },
    costItems: [
      {
        name: String,
        amount: Number
      }
    ],
    marketing: { type: [String], default: [] }
  },
  resources: {
    videos: { type: [String], default: [] },
    articles: [
      {
        title: String,
        url: String
      }
    ]
  }
});

module.exports = mongoose.model("Idea", ideaSchema);
