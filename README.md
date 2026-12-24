# Prajjwal Gupta â€” Portfolio redesign

A responsive, dependency-free portfolio site with a midnight neon visual theme, layered motion and glow effects, a project metrics strip, project filters, expandable details, light/dark theme switching, mobile navigation, and an assistant panel.

## Preview

Open `index.html` in a browser. The guided portfolio answers work in this preview without a server. The hosted AI endpoint runs as a Vercel serverless function.

## Enable hosted AI

Deploy this folder as the site root on Vercel, then add `OPENAI_API_KEY` in the project's environment variables. The key is read only in `api/assistant.js` and never sent to the browser. You can optionally set `OPENAI_MODEL` to use a different Responses API model. Without the key, the assistant falls back to short answers based on the portfolio content.

The endpoint uses the OpenAI Responses API and keeps the portfolio facts in its server-side prompt.

## Files

- `index.html` â€” semantic page structure and portfolio content
- `styles.css` â€” color system, responsive layout, motion, and dark theme
- `script.js` â€” navigation, filtering, project details, and assistant behavior
- `api/assistant.js` â€” Vercel serverless AI endpoint

