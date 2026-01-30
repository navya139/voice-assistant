import express from "express"
import cors from "cors"
import { classifyIntent } from "./intents.js"
import { generateReply } from "./ai.js"

const app = express()
app.use(cors())
app.use(express.json())

app.post("/process", (req, res) => {
  const { text } = req.body

  const intent = classifyIntent(text)
  const response = generateReply(intent)

  res.json({ intent, response })
})

app.listen(8000, () => {
  console.log("✅ Backend running on http://localhost:8000")
})
