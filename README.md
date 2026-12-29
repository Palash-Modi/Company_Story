# FileSure · Executive Filing Story

Institutional Indian fintech briefing turning MCA-style company filings into a 60-second executive story for business owners, CAs, and lawyers.

## Local Run
1. `npm install`
2. Ensure `public/filings.json` exists (root `filings.json` is kept in sync).
3. `npm run dev`
4. Run unit tests: `npm test`
5. Verify production build: `npm run build`

## Deployment
- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts` so `fetch(\`${import.meta.env.BASE_URL}filings.json\`)` resolves cleanly.

## Known Limitations
- All figures and filing IDs in the sample `filings.json` are mock/sample data and not verified MCA records.
- Scale-outlier detection uses a 10x drop heuristic against neighboring FYs; inspect the Data Checks & Raw Audit section before relying on headline totals.

## `ai-chats/` Export Notes
Export conversation transcripts and prompt/iteration logs as Markdown or JSON inside `ai-chats/` before submitting or archiving the repo.
# Company_Story
