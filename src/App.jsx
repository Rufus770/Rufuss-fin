import React, { useEffect, useRef, useState } from 'react'
import ChatMessage from './components/ChatMessage.jsx'
import Spinner from './components/Spinner.jsx'
import { askOpenAI } from './lib/openai.js'

const SYSTEM_PROMPT = 'You are a helpful assistant. Keep answers short and clear.'

export default function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask me anything about banking.' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    setInput('')

    const next = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setLoading(true)

    try {
      const reply = await askOpenAI([{ role: 'system', content: SYSTEM_PROMPT }, ...next])
      setMessages((cur) => [...cur, { role: reply.role, content: reply.content }])
    } catch (err) {
      setMessages((cur) => [
        ...cur,
        { role: 'assistant', content: 'Sorry, something went wrong: ' + (err?.message || '') },
      ])
    } finally {
      setLoading(false)
    }
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  function reset() {
    setMessages([{ role: 'assistant', content: 'New chat started. How can I help?' }])
  }

  return (
    <div className="flex min-h-screen flex-col bg-neutral-950 text-neutral-200">
      <header className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950">
        <div className="mx-auto flex w-full max-w-full md:max-w-2xl lg:max-w-3xl items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3">
          <h1 className="text-base sm:text-lg font-semibold text-[#E50914]">FinBot</h1>
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <button
              onClick={reset}
              className="rounded-md border border-neutral-700 px-2 py-1 font-medium text-neutral-300 transition hover:border-[#E50914] hover:text-[#E50914]"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-full md:max-w-2xl lg:max-w-3xl flex-1 flex-col gap-3 sm:gap-4 px-3 sm:px-4 py-3 sm:py-4">
        <div className="flex-1 space-y-4">
          {messages.map((m, i) => (
            <ChatMessage key={i} role={m.role} content={m.content} />
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <Spinner size="sm" className="border-[#E50914]" />
              <span>Awesomeness is loading …</span>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </main>

      <footer className="sticky bottom-0 border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto w-full max-w-full md:max-w-2xl lg:max-w-3xl px-3 sm:px-4 py-2.5 sm:py-3">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              rows={1}
              placeholder="Type your question… (Enter to send, Shift+Enter for new line)"
              className="min-h-[44px] flex-1 resize-none rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30"
            />
            <button
              onClick={send}
              disabled={loading}
              className="inline-flex h-[44px] items-center justify-center rounded-xl bg-[#E50914] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#f40612] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending…' : 'Send'}
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-neutral-500">
            Local demo. Your API key stays on the server.
          </p>
        </div>
      </footer>
    </div>
  )
}
