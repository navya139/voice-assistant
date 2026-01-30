export function generateReply(intent) {
  if (intent === "SUMMARIZE_EMAIL") {
    return "Here is a summary of your recent emails."
  }

  if (intent === "READ_EMAIL") {
    return "Reading your latest email."
  }

  if (intent === "REPLY_EMAIL") {
    return "What would you like to reply?"
  }

  return "Sorry, I did not understand your command."
}
