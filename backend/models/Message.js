const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  mentorUsername: { type: String, required: true },
  fromUsername: { type: String, required: true },
  fromDisplayName: { type: String, required: true },
  ideaId: { type: String, default: null },
  text: { type: String, required: true },
  reply: { type: String, default: null },
  date: { type: Date, default: Date.now }
});

messageSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model("Message", messageSchema);
