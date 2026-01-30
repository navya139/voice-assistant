import { useState } from "react"
import { sendVoice } from "./api"

export default function App() {
  const [userText, setUserText] = useState("")
  const [assistantText, setAssistantText] = useState("")

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition()
    recognition.lang = "en-US"
    recognition.start()

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript
      setUserText(text)

      const data = await sendVoice(text)
      setAssistantText(data.response)

      speak(data.response)
    }
  }

  const speak = (text) => {
    const msg = new SpeechSynthesisUtterance(text)
    speechSynthesis.speak(msg)
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>🎤 Voice Assistant</h1>
      <button onClick={startListening}>Start Speaking</button>

      <p><strong>You:</strong> {userText}</p>
      <p><strong>Assistant:</strong> {assistantText}</p>
    </div>
  )
}
