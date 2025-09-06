# FinBot (React + Tailwind + OpenAI via Netlify Functions)

Beginner‑friendly chatbot built with React (Vite) and Tailwind CSS. It calls the OpenAI API securely through a Netlify Function so your API key stays on the server.

## Features

- Simple chat UI with conversation history
- Minimalist dark theme (Netflix‑style accents)
- Loading indicator and inline status ("Awesomeness is loading ...")
- Secure serverless call to OpenAI (no API key in the browser)

## Project structure

```
rufusk/
├─ src/
│  ├─ components/
│  │  ├─ ChatMessage.jsx
│  │  └─ Spinner.jsx
│  ├─ lib/openai.js        # calls the Netlify Function endpoint
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ netlify/
│  └─ functions/
│     └─ ask-openai.js     # serverless function that calls OpenAI
├─ netlify.toml             # Netlify build + redirects + functions config
├─ index.html
├─ package.json             # dev script uses Netlify CLI
├─ .gitignore               # ignores .env
├─ .env                     # local env (not tracked)
└─ .env.example
```

## Prerequisites

- Node.js 18+
- A Netlify account (for deploy)
- An OpenAI API key

## 1) Install dependencies

```bash
# In the rufusk folder
npm install
```

## 2) Add your API key (local)

Create `.env` from the example and add your key:

```bash
cp .env.example .env
# then edit .env and set
OPENAI_API_KEY=sk-proj-...your_key...
# (The function also falls back to VITE_OPENAI_API_KEY for local dev.)
```

Note: `.env` is gitignored to protect your key.

## 3) Run locally with Netlify CLI

```bash
npm run dev
# This runs: npx netlify-cli dev
# App at http://localhost:8888 (Vite + Functions proxied automatically)
```

## 4) Deploy to Netlify

Option A: Netlify CLI

```bash
# Login and link once
npx netlify-cli login
npx netlify-cli init

# Set server env vars on Netlify
npx netlify-cli env:set OPENAI_API_KEY "sk-proj-...your_key..."
# Optional if you need them:
# npx netlify-cli env:set OPENAI_ORG "org_123"
# npx netlify-cli env:set OPENAI_PROJECT "proj_123"

# Deploy
npm run netlify:deploy:prod
```

Option B: Netlify UI (Git connect)

- New site from Git → choose your repo
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- Environment variables: add `OPENAI_API_KEY` (and optional `OPENAI_ORG`, `OPENAI_PROJECT`)
- Deploy

## How it works (short)

- `src/lib/openai.js` posts to `/.netlify/functions/ask-openai` with your messages.
- `netlify/functions/ask-openai.js` reads `OPENAI_API_KEY` on the server and calls `https://api.openai.com/v1/chat/completions`.
- The function returns `{ role, content }` to the browser.

## Changing the model

In `src/lib/openai.js` we default to `gpt-4o-mini`. You can pass a different `model` when calling `askOpenAI` or change the default.

## Troubleshooting

- 401 Unauthorized → Check `OPENAI_API_KEY` value in Netlify (Site settings → Environment variables) or your local `.env`.
- Network error calling the function → Use `npm run dev` (Netlify dev) locally so the function is available.
- Build succeeds but function 404 on production → Make sure `netlify.toml` and `netlify/functions/` are in the repo and `OPENAI_API_KEY` is set in the site settings.

## License

MIT. Educational use only.
