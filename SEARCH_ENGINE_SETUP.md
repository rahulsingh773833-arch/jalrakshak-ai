# JalRakshak AI — Web and Scientific Research Search

## What changed in V5.0.1-dev

- Replaced Wikipedia-led question answering with Tavily web search.
- Uses Tavily advanced search with up to eight results and source content for detailed answers.
- Retrieves scholarly works and abstracts from OpenAlex in parallel.
- Applies a relevance filter before showing source material.
- Keeps investigation measurements and mapped context separate from retrieved research.
- Keeps search credentials on the server; the browser never receives the Tavily API key.
- If Tavily is unavailable or not configured, the assistant reports that state and can still show relevant OpenAlex research when available.

## Configure Tavily locally

1. Create a Tavily account and generate an API key at https://app.tavily.com/.
2. Copy `.env.example` to `.env` in the project root.
3. Set `TAVILY_API_KEY` in `.env`.
4. Run `npm install` and `npm run dev`.
5. Open the JalRakshak AI assistant and ask a detailed question.

Do not name the variable `VITE_TAVILY_API_KEY`. Vite exposes variables with the `VITE_` prefix to browser code. The server-side variable must remain `TAVILY_API_KEY`.

## Configure on Render

Open the JalRakshak Web Service → Environment → Add Environment Variable:

- Key: `TAVILY_API_KEY`
- Value: your Tavily API key

Save and redeploy the service. Do not commit `.env` or paste the key into frontend source code.

## API behaviour

The frontend sends the question to the same-origin `/api/research` endpoint. The Node/Vite server plugin calls `https://api.tavily.com/search` with advanced search, up to eight results, relevant content chunks, and Tavily's advanced answer. The key remains server-side. The endpoint applies a basic per-client limit of 12 requests per minute. OpenAlex is queried independently for scholarly research records.

Tavily free-plan credit limits and provider availability can change. Advanced search uses more credits than basic search. Check the current Tavily dashboard and documentation for the account's limits: https://docs.tavily.com/documentation/api-credits

## Scientific limitations

Search relevance is not proof of scientific validity. Open original sources, inspect methods and dates, and use applicable standards. Search results and abstracts are not substitutes for laboratory tests. A nearby industry, drain, road, or building does not establish pollution causation. JalRakshak must label screening flags and model outputs as preliminary.
