export function classifyIntent(text) {
  const t = text.toLowerCase()

  if (t.includes("summarize")) return "SUMMARIZE_EMAIL"
  if (t.includes("read")) return "READ_EMAIL"
  if (t.includes("reply")) return "REPLY_EMAIL"

  return "UNKNOWN"
}
