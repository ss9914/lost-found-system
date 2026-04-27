const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  status: {
    type: String,
    enum: ["lost", "found", "claimed"],
    default: "lost"
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location"
  },
  dateReported: {
    type: Date,
    default: Date.now
  },
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);