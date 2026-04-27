const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({
  item: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item"
  },
  claimer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  proof: String, // description or proof text
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Claim", claimSchema);