const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: String,
  amount: Number,
  type: {
    type: String,
    enum: ["income", "expense"],
    required: true
  },
  category: String,
  date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

module.exports = mongoose.model("Transaction", transactionSchema)
