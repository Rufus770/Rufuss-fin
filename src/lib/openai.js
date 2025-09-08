export async function askOpenAI(messages) {
  const res = await fetch('/.netlify/functions/ask-openai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`OpenAI function error: ${res.status} ${res.statusText} - ${errText}`)
  }

  const reply = await res.json()
  if (!reply?.content) {
    throw new Error('No response from model.')
  }
  return reply
}
