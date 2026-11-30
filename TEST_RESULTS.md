# Test results — JalRakshak AI 5.0.1-dev

- `npm test`: **124 passed, 0 failed**.
- New tests cover source relevance filtering, detailed evidence summaries, the server-side Tavily proxy, missing-key behaviour, and returned source links.
- Plain JavaScript syntax checks passed for `src/hybridKnowledge.js`, `src/sensorGatewayPlugin.js`, and `vite.config.js`.
- Production build: **not verified**. `npm ci` timed out in this environment while fetching dependencies, leaving Vite's package files incomplete; `npm run build` therefore could not start (`vite: not found`). Run the commands below on the target Windows machine with working package-registry access.

```powershell
npm ci
npm test
npm run build
npm run dev
```

## Research assistant changes

- Wikipedia is no longer queried by the active JalRakshak assistant.
- Tavily advanced web search retrieves up to eight source records and an AI-generated search answer.
- OpenAlex is queried in parallel for scholarly works and abstracts.
- Retrieved records pass through a relevance filter before display.
- Search credentials remain server-side in `TAVILY_API_KEY`; no `VITE_` key is used.
- The `/api/research` endpoint applies a basic limit of 12 requests per client per minute.
- If Tavily is not configured or unavailable, the interface reports the issue and may still show relevant OpenAlex research.

## Known manual verification still required

- Add a valid `TAVILY_API_KEY` to the local `.env` or Render environment and verify a live search.
- Verify Tavily free-credit usage and provider rate limits in the account dashboard.
- Verify OpenAlex and Tavily behaviour in a deployed browser.
- Complete the production build on the target Windows environment.
- Verify browser speech, PDF printing, WebGL scenes, and other existing app workflows after installation.

## Scientific limitations

Search relevance and AI-generated summaries are not proof of scientific validity. Read original sources, inspect methods and dates, and apply the relevant standard. Search snippets and abstracts are not substitutes for laboratory testing. Mapped proximity does not prove pollution causation.
