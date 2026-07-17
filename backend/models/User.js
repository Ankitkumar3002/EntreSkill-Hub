const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  displayName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    required: true,
    enum: ["learner", "mentor", "admin"],
  },
  password: {
    type: String,
    required: true,
  },
  joined: {
    type: Date,
    default: Date.now,
  },
  skills: { type: [String], default: [] },
  bookmarks: { type: [String], default: [] },
  progress: { type: mongoose.Schema.Types.Mixed, default: {} },
  mentorProfile: {
    expertise: { type: [String], default: [] },
    bio: { type: String, default: "" },
    experience: { type: String, default: "" },
    verified: { type: Boolean, default: false },
    resources: [{
      id: String,
      title: String,
      url: String,
      type: { type: String }, // 'type' is a reserved keyword in Mongoose schemas if not specified as an object
      approved: { type: Boolean, default: false }
    }]
  }
});

module.exports = mongoose.model("User", userSchema);
