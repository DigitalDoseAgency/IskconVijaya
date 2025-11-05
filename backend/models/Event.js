
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  image: { type: String, required: true }, // image URL or filename
  createdBy: { type: String, required: true }, // admin username or id
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("blogs", eventSchema);
