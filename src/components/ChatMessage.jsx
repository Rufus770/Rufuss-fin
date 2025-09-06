import React from 'react'

export default function ChatMessage({ role, content }) {
  const isUser = role === 'user'
  return (
    <div className={`flex w-full gap-3 ${isUser ? 'justify-end' : 'justify-start'} `}>
      {!isUser && (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-[#E50914] text-[10px] font-bold uppercase leading-none">FB</div>
      )}
      <div
        className={`max-w-[80%] whitespace-pre-wrap break-words rounded-xl px-4 py-2 text-sm leading-relaxed shadow-sm border ${
          isUser
            ? 'border-neutral-700 bg-neutral-800 text-neutral-100'
            : 'border-neutral-800 bg-neutral-900 text-neutral-200'
        }`}
      >
        {content}
      </div>
      {isUser && (
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800 text-neutral-200">🙋‍♂️</div>
      )}
    </div>
  )
}
