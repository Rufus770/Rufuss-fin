export async function askOpenAI(messages, opts = {}) {
  const { model = 'gpt-4o-mini', temperature = 0.3 } = opts
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey || apiKey.includes('REPLACE_WITH')) {
    throw new Error('Missing VITE_OPENAI_API_KEY in .env. Add your key and restart the dev server.')
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`OpenAI API error: ${res.status} ${res.statusText} - ${errText}`)
  }

  const data = await res.json()
  const choice = data?.choices?.[0]?.message
  if (!choice?.content) {
    throw new Error('No response from model. Check your model name and API key permissions.')
  }
  return choice
}
