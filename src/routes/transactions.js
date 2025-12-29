const express = require("express")
const Transaction = require("../models/Transaction")
const auth = require("../middleware/auth")

const router = express.Router()

// Add transaction
router.post("/", auth, async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    userId: req.userId
  })
  res.status(201).json(transaction)
})

// Get transactions (optional date filter)
router.get("/", auth, async (req, res) => {
  const { startDate, endDate } = req.query

  let filter = { userId: req.userId }

  if (startDate && endDate) {
    filter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  }

  const transactions = await Transaction.find(filter).sort({ date: -1 })
  res.json(transactions)
})

// Update transaction
router.put("/:id", auth, async (req, res) => {
  const updated = await Transaction.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  )
  res.json(updated)
})

// Delete transaction
router.delete("/:id", auth, async (req, res) => {
  await Transaction.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  })
  res.json({ message: "Transaction deleted" })
})

module.exports = router
