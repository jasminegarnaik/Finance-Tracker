require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch(err => console.error("Mongo error:", err))

app.use("/api/auth", require("./routes/auth"))
app.use("/api/transactions", require("./routes/transactions"))
app.use("/api/reports", require("./routes/reports"))

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})
