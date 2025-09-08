# FinBot (React + Netlify Function)

A tiny React chatbot. The UI calls a Netlify Function which talks to OpenAI, then returns the reply.
Uses Tailwind CSS for styling.

## Quick start

1) Install
```bash
npm install
```

2) Add your API key
```bash
cp .env.example .env
# then edit .env and set
OPENAI_API_KEY=sk-proj-...
```

3) Run
```bash
npm run dev
# opens http://localhost:8888
```

## Files
- `src/App.jsx` — simple chat UI (one component)
- `src/lib/openai.js` — calls the function
- `src/index.css` — Tailwind entry file (uses @tailwind base; components; utilities)
- `tailwind.config.js` — Tailwind config
- `netlify/functions/ask-openai.js` — serverless function (ESM)
- `netlify.toml` — Netlify config

That’s it. Edit `App.jsx` (JSX with Tailwind classes) and `src/index.css` to customize the UI.
