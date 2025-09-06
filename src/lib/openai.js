export async function askOpenAI(messages, opts = {}) {
  const { model = 'gpt-4o-mini', temperature = 0.3 } = opts

  // Call the Netlify Function (server-side) to keep the API key secret
  const endpoint = import.meta.env.VITE_FUNCTIONS_URL || '/.netlify/functions/ask-openai'

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, model, temperature }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`OpenAI function error: ${res.status} ${res.statusText} - ${errText}`)
  }

  // Function returns the message object directly: { role, content }
  const reply = await res.json()
  if (!reply?.content) {
    throw new Error('No response from model. Check your function logs and API key on Netlify.')
  }
  return reply
}
