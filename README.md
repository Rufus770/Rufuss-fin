# Rufusk Chatbot (React + Tailwind + OpenAI)

Beginner‑friendly chatbot built with React (Vite) and Tailwind CSS. It calls the OpenAI API **directly from the browser** using a `.env` value (Vite style). This is meant for local demos and assignments only.

> IMPORTANT: Calling OpenAI from the frontend exposes your API key to anyone who can view the network requests or source. This repo intentionally does not ignore `.env` so reviewers can run the project with your key. Never deploy this publicly with a real key.

## Features

- Simple chat UI with conversation history
- Loading indicator while the AI is thinking
- Direct `fetch` call to OpenAI Chat Completions API
- Very small, easy‑to‑read codebase

## Project structure

```
rufusk/
├─ src/
│  ├─ components/
│  │  ├─ ChatMessage.jsx
│  │  └─ Spinner.jsx
│  ├─ lib/openai.js
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ .gitignore     (intentionally does NOT ignore .env)
├─ .env           (put your key here; will be committed if you push)
└─ .env.example
```

## Prerequisites

- Node.js 18+ and npm
- An OpenAI API key

## 1) Local setup

```bash
# In the rufusk folder
npm install
```

## 2) Add your API key

This project uses Vite env variables that must start with `VITE_`.

- Open `.env` and paste your key:

```
VITE_OPENAI_API_KEY=sk-...your_key...
```

- For this demo, `.env` is NOT gitignored. If you push this repo online, your key will be visible. If you want to keep your key private, add `.env` back to `.gitignore`.

## 3) Run the app

```bash
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

Type a question and press Enter to send. Shift+Enter adds a new line.

## How it works (short explanation)

- `src/lib/openai.js` has a simple `askOpenAI(messages)` function.
- It sends a POST request to `https://api.openai.com/v1/chat/completions` with your key from `import.meta.env.VITE_OPENAI_API_KEY`.
- `src/App.jsx` keeps the message list in React state, displays bubbles, and calls `askOpenAI` when you press Send.
- UI is styled using Tailwind classes from `src/index.css`.

## Changing the model

In `src/lib/openai.js` we default to `gpt-4o-mini`. You can change it to another chat model you have access to.

## Security warning (please read)

- Frontend-only apps cannot truly keep secrets. Your API key will be visible in DevTools and network requests.
- Anyone who runs or inspects this app can use your key while it is present in `.env`.
- If you need a secure real-world app, put the API call on a server (Node/Express server, Vercel Serverless Function, etc.) and call that from the frontend instead.

## Troubleshooting

- Error: `Missing VITE_OPENAI_API_KEY` → Add your key to `.env` and restart `npm run dev`.
- 401 Unauthorized → Your key is invalid or has no access to the chosen model.
- Network/CORS error → Make sure you are connected to the internet and the key is present.

## License

MIT. Educational use only.
