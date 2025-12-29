const express = require("express")
const Transaction = require("../models/Transaction")
const auth = require("../middleware/auth")

const router = express.Router()

// Monthly summary
router.get("/monthly", auth, async (req, res) => {
  const { year, month } = req.query

  const start = new Date(year, month - 1, 1)
  const end = new Date(year, month, 1)

  const data = await Transaction.aggregate([
    {
      $match: {
        userId: req.userId,
        date: { $gte: start, $lt: end }
      }
    },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" }
      }
    }
  ])

  res.json(data)
})

// Category-wise expense breakdown
router.get("/category", auth, async (req, res) => {
  const { startDate, endDate } = req.query

  let match = {
    userId: req.userId,
    type: "expense"
  }

  if (startDate && endDate) {
    match.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  }

  const data = await Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ])

  res.json(data)
})

module.exports = router
