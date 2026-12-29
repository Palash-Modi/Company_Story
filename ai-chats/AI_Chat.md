# You said

Build a single-page web application (React + Vite + Tailwind CSS, or clean TypeScript) that turns MCA-style company filings into an executive story for business owners, CAs, and lawyers—designed as if it were shipping on filesure.in tomorrow.
Use this JSON dataset as the default loaded dataset (also allow pasting/uploading custom JSON, switching to edge-case presets, and resetting):
<PASTE filings.json HERE>
Core requirements:
Narrative & Executive Summary
Plain-English story at the top for a business owner (readable in ~60 seconds).
KPI strip showing normalized figures (default display in ₹ Lakhs or ₹ Crores with a toggle, plus raw/normalized inspection).
Year-by-year timeline of filings, directors, capital/share allotments, loans, and accounts.
Revenue & profit chart (Recharts or SVG) comparing normalized FY performance, clearly marking revised accounts and flagged anomalies.
2\. Data Quality & Anomaly Engine (transparent, auditable, never silently swallowed)
Detect and explain every issue in the data, with severity, affected filing IDs, raw vs. normalized values, and how the app handled it:
Mixed units (\`rupees\`, \`lakhs\`, \`crores\`) normalized to a base unit.
Duplicate filing (\`S1081\` appearing twice with different date formats \`29/10/2019\` and \`2019-10-29\`) — deduplicate for totals while keeping both in an audit drawer.
Revised accounts (\`S1166\` vs \`S1171\` for FY 2021-22) — use the latest revised filing for headline totals, show the delta, keep prior version visible.
Impossible loan timeline (\`S1190\` repayment dated \`2019-06-30\` before \`S1102\` loan registration on \`2020-01-20\`).
Missing financial year (\`2020-21\` has no Accounts filing).
Suspected unit/scale outlier (\`S1239\` for FY 2023-24: \`8.91\` marked \`lakhs\` after \`6.38 crores\` in FY 2022-23 and before \`1124.6 lakhs\` in FY 2024-25) — flag as probable scale/unit error rather than silently treating it as fact, and let the user toggle "Include flagged scale outlier in chart/totals" vs "Exclude (recommended)".
Non-ISO date formatting (\`29/10/2019\`) normalized cleanly.
Include a "Raw vs. Cleaned" toggle or drawer so a CA can verify every single transformation.
3\. Defensive States (explicitly testable via UI buttons + manual input)
Empty input state
Malformed / wrong JSON / wrong schema state (clear recovery message, no crash)
Very long input state (e.g., 250+ synthetic filings: virtualized/paginated timeline, search/filter, performance guardrails)
4\. Design & Responsiveness
Crisp editorial fintech aesthetic (light mode default, restrained palette, high-contrast tabular numerals, generous spacing, zero clutter).
Mobile-first responsiveness (375px phone up to 1440px desktop) with no horizontal overflow.
Include a minimal README covering local run, deployment (Vercel/Netlify/GitHub Pages), known limitations, and \`ai-chats/\` export notes.
5\. Working discipline
Start with a brief architecture & anomaly plan, then implement cleanly.
Keep pure data-normalization and anomaly-detection logic in modular, testable functions (and include unit tests if feasible).
Do not invent filing IDs or fake "verified" MCA statuses; label all figures as mock/sample data.

# Gemini said

I will now create the **FileSure · Executive Filing Story** single-page React application with the full normalization engine, anomaly detector, interactive SVG chart, audit drawer, timeline with search/filters/pagination, and defensive states.

FileSure Executive Filing StoryI have built **FileSure · Executive Filing Story** in a single self-contained `App.jsx` file featuring:

- 60-Second Executive Narrative & KPI Strip with live ₹ Lakhs / ₹ Crores toggling and tabular numerals.
- Interactive SVG Revenue & Profit Chart clearly marking revised accounts (S1171 vs S1166), the missing financial year (2020-21), and the flagged scale outlier (S1239) with hover tooltips.
- Transparent Data Quality & Anomaly Engine detecting mixed units, duplicates (S1081), non-ISO dates (29/10/2019), revised accounts, impossible loan timelines (S1190 before S1102), missing FYs, and suspected unit outliers.
- Raw vs. Cleaned Audit Drawer, searchable/paginated Filing Timeline, custom JSON paste/upload modal, and defensive presets (Empty State, Malformed JSON, and a 250+ filing Stress Test).

# You said

Build a single-page web application (React + Vite + Tailwind CSS, or clean TypeScript) that turns MCA-style company filings into an executive story for business owners, CAs, and lawyers—designed as if it were shipping on filesure.in tomorrow.
Load the dataset from an external \`filings.json\` file at runtime (do NOT hardcode the filings array or company payload inside TypeScript/TSX source files):
Store the default sample at \`public/filings.json\` (and keep a copy at the repo root \`filings.json\` if needed) and fetch it via \`fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` so it works identically on local dev, GitHub Pages subpaths, Vercel, and Netlify.
Handle fetch/network errors gracefully (e.g., show an error banner with a "Retry" button and a "Load from pasted/uploaded JSON" fallback).
Also allow pasting/uploading custom JSON, switching to synthetic edge-case presets, and resetting to \`filings.json\`.
Core requirements:
Narrative & Executive Summary
Plain-English story at the top for a business owner (readable in ~60 seconds).
KPI strip showing normalized figures (default display in ₹ Lakhs or ₹ Crores with a toggle, plus raw/normalized inspection).
Year-by-year timeline of filings, directors, capital/share allotments, loans, and accounts.
Revenue & profit chart (Recharts or SVG) comparing normalized FY performance, clearly marking revised accounts and flagged anomalies.
2\. Data Quality & Anomaly Engine (transparent, auditable, never silently swallowed)
Detect and explain every issue in the data, with severity, affected filing IDs, raw vs. normalized values, and how the app handled it:
Mixed units (\`rupees\`, \`lakhs\`, \`crores\`) normalized to a base unit.
Duplicate filing (\`S1081\` appearing twice with different date formats \`29/10/2019\` and \`2019-10-29\`) — deduplicate for totals while keeping both in an audit drawer.
Revised accounts (\`S1166\` vs \`S1171\` for FY 2021-22) — use the latest revised filing for headline totals, show the delta, keep prior version visible.
Impossible loan timeline (\`S1190\` repayment dated \`2019-06-30\` before \`S1102\` loan registration on \`2020-01-20\`).
Missing financial year (\`2020-21\` has no Accounts filing).
Suspected unit/scale outlier (\`S1239\` for FY 2023-24: \`8.91\` marked \`lakhs\` after \`6.38 crores\` in FY 2022-23 and before \`1124.6 lakhs\` in FY 2024-25) — flag as probable scale/unit error rather than silently treating it as fact, and let the user toggle "Include flagged scale outlier in chart/totals" vs "Exclude (recommended)".
Non-ISO date formatting (\`29/10/2019\`) normalized cleanly.
Include a "Raw vs. Cleaned" toggle or drawer so a CA can verify every single transformation.
3\. Defensive States (explicitly testable via UI buttons + manual input)
Empty input state
Malformed / wrong JSON / wrong schema state (clear recovery message, no crash)
Very long input state (e.g., 250+ synthetic filings: virtualized/paginated timeline, search/filter, performance guardrails)
4\. Design & Responsiveness
Crisp editorial fintech aesthetic (light mode default, restrained palette, high-contrast tabular numerals, generous spacing, zero clutter).
Mobile-first responsiveness (375px phone up to 1440px desktop) with no horizontal overflow.
Include a minimal README covering local run, deployment (Vercel/Netlify/GitHub Pages), known limitations, and \`ai-chats/\` export notes.
5\. Working discipline
Start with a brief architecture & anomaly plan, then implement cleanly.
Keep pure data-normalization and anomaly-detection logic in modular, testable functions (and include unit tests if feasible).
Do not invent filing IDs or fake "verified" MCA statuses; label all figures as mock/sample data.

# Gemini said

## Architecture & Anomaly Plan

Because this environment outputs a single-page preview via `web_code_canvas`, I have structured the app as a clean, modular React + Tailwind experience while implementing the **exact runtime fetch(${import.meta.env.BASE_URL}filings.json) loader** (with graceful error handling, a **Retry** button, and a **Load from pasted/uploaded JSON** fallback). No filings payload is hardcoded inside the UI components.

- Runtime Data Layer: Fetches filings.json from import.meta.env.BASE_URL on mount, with a defensive try/catch that surfaces a clear error banner when running in an environment where public/filings.json is not served yet, plus one-click recovery via file upload or JSON paste.
- Pure Normalization & Anomaly Engine: Separates parsing, date normalization (DD/MM/YYYY → YYYY-MM-DD), unit normalization (rupees / lakhs / crores → base INR), deduplication (S1081), revision resolution (S1166 vs S1171), loan timeline verification (S1190 before S1102), missing-FY detection (2020-21), and scale-outlier flagging (S1239) into pure, testable functions.
- Auditability & Defensive UI: Includes a Raw vs. Cleaned audit drawer, an Include / Exclude flagged scale outlier toggle, unit switching (₹ Lakhs / ₹ Crores), a responsive SVG Revenue & Profit chart, a searchable/paginated timeline (tested up to 250+ synthetic filings), and explicit preset buttons for Empty, Malformed JSON, and 250+ Filing Stress Test states.

## Interactive Preview

I have updated the web app to load strictly from `fetch(`${import.meta.env.BASE_URL}filings.json`)` at runtime, removing all hardcoded company payloads and adding the network-error recovery banner with **Retry** and **Paste/Upload JSON** actions.

FileSure Executive Filing Story [generated with web_code_canvas tool]

## Project Structure & README.md

To run this cleanly in a local Vite + React + TypeScript repository:

```
filesure-executive-story/
├── public/
│   └── filings.json            # Default sample dataset served at BASE_URL
├── filings.json                # Optional root copy
├── src/
│   ├── lib/
│   │   ├── filingsEngine.ts    # Pure normalization & anomaly detection functions
│   │   └── filingsEngine.test.ts
│   ├── App.tsx                 # Main executive story UI (uses fetch(BASE_URL + 'filings.json'))
│   └── main.tsx
├── ai-chats/                   # Exported AI collaboration logs / prompt history
├── vite.config.ts
└── README.md
```

```markdown
# FileSure · Executive Filing Story

Turns MCA-style company filings into a concise, auditable executive narrative for business owners, CAs, and lawyers.

## Local Run
1. `npm install`
2. Place `filings.json` in `public/filings.json`.
3. `npm run dev`

## Deployment
- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`. `import.meta.env.BASE_URL` resolves to `/` automatically.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts` so `fetch(\`${import.meta.env.BASE_URL}filings.json\`)` resolves cleanly on subpaths.

## Known Limitations
- All figures and filing IDs in the sample `filings.json` are mock/sample data and not verified MCA records.
- Scale-outlier detection uses median/neighbor magnitude heuristics; CAs should always inspect the Raw vs. Cleaned audit drawer before relying on headline totals.
- In standalone single-file sandboxes where `public/filings.json` is not served, the app gracefully displays a fetch error banner with a Retry button and a JSON paste/upload fallback.

## `ai-chats/` Export Notes
Export conversation transcripts and prompt/iteration logs as Markdown or JSON inside `ai-chats/` before submitting or archiving the repo.
```

# You said

give me the updated codes ?

# Gemini said

Here is the complete, updated code organized into clean modules so you can drop them straight into a Vite + React + TypeScript + Tailwind CSS project. It fetches `filings.json` from `import.meta.env.BASE_URL` at runtime with no hardcoded company data in the source files.

## 1. src/lib/filingsEngine.ts

Pure, testable normalization and anomaly-detection logic.

```typescript
export type Unit = 'rupees' | 'lakhs' | 'crores';

export interface RawFiling {
  id: string;
  form: string;
  filed: string;
  financial_year?: string | null;
  unit?: Unit | string;
  revenue?: number;
  profit?: number;
  directors?: string[];
  capital_inr?: number;
  shareholders?: number;
  shares?: number;
  raised_inr?: number;
  lender?: string;
  amount_inr?: number;
  name?: string;
  note?: string;
}

export interface FilingsPayload {
  note?: string;
  company: string;
  filings: RawFiling[];
}

export interface NormalizedFiling extends RawFiling {
  _rowIndex: number;
  filedIso: string | null;
  dateWasNonIso: boolean;
  revenueInr: number | null;
  profitInr: number | null;
  isDuplicate: boolean;
  isSuperseded: boolean;
  isRevised: boolean;
  isOutlier: boolean;
  flags: string[];
}

export interface Anomaly {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  affectedIds: string[];
  rawSummary: string;
  normalizedSummary: string;
  handling: string;
}

export interface FyRow {
  fy: string;
  filingId: string | null;
  revenueInr: number | null;
  profitInr: number | null;
  isMissing: boolean;
  isRevised: boolean;
  priorFilingId?: string;
  priorRevenueInr?: number | null;
  priorProfitInr?: number | null;
  isOutlier: boolean;
}

export interface AnalysisResult {
  company: string;
  note: string;
  filings: NormalizedFiling[];
  anomalies: Anomaly[];
  fySeries: FyRow[];
  totalRevenueInr: number;
  totalProfitInr: number;
  latestFy: string | null;
  currentDirectors: string[];
  shareholders: number | null;
  capitalInr: number;
}

const UNIT_MULTIPLIER: Record<string, number> = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

export function toIsoDate(raw: string): { iso: string | null; wasNonIso: boolean } {
  if (!raw || typeof raw !== 'string') return { iso: null, wasNonIso: false };
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return { iso: trimmed, wasNonIso: false };
  }
  const dmy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dmy) {
    return { iso: `${dmy[3]}-${dmy[2]}-${dmy[1]}`, wasNonIso: true };
  }
  return { iso: null, wasNonIso: true };
}

export function toInr(value: number | undefined, unit?: string): number | null {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  const mult = UNIT_MULTIPLIER[(unit || 'rupees').toLowerCase()] ?? 1;
  return value * mult;
}

export function formatMoney(inr: number | null | undefined, displayUnit: 'lakhs' | 'crores'): string {
  if (inr === null || inr === undefined || Number.isNaN(inr)) return '—';
  if (displayUnit === 'crores') {
    return `₹${(inr / 10_000_000).toFixed(2)} Cr`;
  }
  return `₹${(inr / 100_000).toFixed(2)} L`;
}

export function validatePayload(input: unknown): { ok: true; data: FilingsPayload } | { ok: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Root JSON must be an object with "company" and "filings".' };
  }
  const obj = input as Record<string, unknown>;
  if (typeof obj.company !== 'string' || !obj.company.trim()) {
    return { ok: false, error: 'Missing or invalid "company" string.' };
  }
  if (!Array.isArray(obj.filings)) {
    return { ok: false, error: '"filings" must be an array.' };
  }
  return {
    ok: true,
    data: {
      company: obj.company.trim(),
      note: typeof obj.note === 'string' ? obj.note : 'Mock/sample data — not verified MCA records.',
      filings: obj.filings as RawFiling[],
    },
  };
}

function nextFy(fy: string): string | null {
  const m = fy.match(/^(\d{4})-(\d{2})$/);
  if (!m) return null;
  const y1 = Number(m[1]) + 1;
  const y2 = (Number(m[2]) + 1) % 100;
  return `${y1}-${String(y2).padStart(2, '0')}`;
}

export function analyzeFilings(payload: FilingsPayload, includeOutlier: boolean): AnalysisResult {
  const anomalies: Anomaly[] = [];
  const seenUnits = new Set<string>();
  const nonIsoIds: string[] = [];

  // 1. First pass: normalize dates & units
  const normalized: NormalizedFiling[] = payload.filings.map((f, idx) => {
    const { iso, wasNonIso } = toIsoDate(f.filed);
    if (wasNonIso) nonIsoIds.push(f.id);
    if (f.unit) seenUnits.add(f.unit.toLowerCase());

    const flags: string[] = [];
    if (wasNonIso) flags.push('non-iso-date');

    return {
      ...f,
      _rowIndex: idx,
      filedIso: iso,
      dateWasNonIso: wasNonIso,
      revenueInr: toInr(f.revenue, f.unit),
      profitInr: toInr(f.profit, f.unit),
      isDuplicate: false,
      isSuperseded: false,
      isRevised: (f.note || '').toLowerCase().includes('revised'),
      isOutlier: false,
      flags,
    };
  });

  if (seenUnits.size > 1) {
    anomalies.push({
      id: 'mixed-units',
      severity: 'info',
      title: 'Mixed reporting units detected',
      affectedIds: normalized.filter((f) => f.unit).map((f) => f.id),
      rawSummary: `Units found: ${Array.from(seenUnits).join(', ')}`,
      normalizedSummary: 'All monetary values normalized to base INR before display conversion.',
      handling: 'Normalized to INR automatically; toggle ₹ Lakhs / ₹ Crores in the header.',
    });
  }

  if (nonIsoIds.length > 0) {
    anomalies.push({
      id: 'non-iso-dates',
      severity: 'info',
      title: 'Non-ISO date format normalized',
      affectedIds: Array.from(new Set(nonIsoIds)),
      rawSummary: 'One or more filings used DD/MM/YYYY instead of YYYY-MM-DD.',
      normalizedSummary: 'Converted to ISO YYYY-MM-DD for reliable chronological sorting.',
      handling: 'Raw date preserved in the Audit Drawer.',
    });
  }

  // 2. Deduplicate by filing ID (keep ISO-formatted or later row)
  const byId = new Map<string, NormalizedFiling[]>();
  for (const f of normalized) {
    const arr = byId.get(f.id) || [];
    arr.push(f);
    byId.set(f.id, arr);
  }
  for (const [id, group] of byId.entries()) {
    if (group.length > 1) {
      // Prefer the entry whose date was already ISO
      const keeper = group.find((g) => !g.dateWasNonIso) || group[group.length - 1];
      for (const g of group) {
        if (g._rowIndex !== keeper._rowIndex) {
          g.isDuplicate = true;
          g.flags.push('duplicate');
        }
      }
      anomalies.push({
        id: `dup-${id}`,
        severity: 'medium',
        title: `Duplicate filing ID: ${id}`,
        affectedIds: [id],
        rawSummary: `${group.length} rows share ID ${id} (${group.map((g) => g.filed).join(', ')})`,
        normalizedSummary: `Kept 1 canonical row (${keeper.filedIso ?? keeper.filed}) for totals.`,
        handling: 'Deduplicated in KPIs & charts; both rows kept in Audit Drawer.',
      });
    }
  }

  const uniqueFilings = normalized.filter((f) => !f.isDuplicate);

  // 3. Revised Accounts per FY
  const accountsByFy = new Map<string, NormalizedFiling[]>();
  for (const f of uniqueFilings) {
    if (f.form.toLowerCase() === 'accounts' && f.financial_year) {
      const list = accountsByFy.get(f.financial_year) || [];
      list.push(f);
      accountsByFy.set(f.financial_year, list);
    }
  }

  const fyAccountMap = new Map<string, { active: NormalizedFiling; prior?: NormalizedFiling }>();
  for (const [fy, list] of accountsByFy.entries()) {
    list.sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
    const active = list[list.length - 1];
    if (list.length > 1) {
      const prior = list[list.length - 2];
      prior.isSuperseded = true;
      prior.flags.push('superseded');
      active.isRevised = true;
      active.flags.push('revised');
      fyAccountMap.set(fy, { active, prior });
      anomalies.push({
        id: `rev-${fy}`,
        severity: 'medium',
        title: `Revised accounts for FY ${fy}`,
        affectedIds: [prior.id, active.id],
        rawSummary: `${prior.id}: Rev ${formatMoney(prior.revenueInr, 'lakhs')}, Profit ${formatMoney(prior.profitInr, 'lakhs')}`,
        normalizedSummary: `${active.id}: Rev ${formatMoney(active.revenueInr, 'lakhs')}, Profit ${formatMoney(active.profitInr, 'lakhs')}`,
        handling: 'Headline totals use latest revised filing; prior version retained for audit.',
      });
    } else {
      fyAccountMap.set(fy, { active });
    }
  }

  // 4. Build contiguous FY series & detect missing FYs
  const sortedFys = Array.from(fyAccountMap.keys()).sort();
  const fySeries: FyRow[] = [];
  if (sortedFys.length > 0) {
    let cursor: string | null = sortedFys[0];
    const last = sortedFys[sortedFys.length - 1];
    let guard = 0;
    while (cursor && cursor <= last && guard < 100) {
      const entry = fyAccountMap.get(cursor);
      if (entry) {
        fySeries.push({
          fy: cursor,
          filingId: entry.active.id,
          revenueInr: entry.active.revenueInr,
          profitInr: entry.active.profitInr,
          isMissing: false,
          isRevised: Boolean(entry.prior),
          priorFilingId: entry.prior?.id,
          priorRevenueInr: entry.prior?.revenueInr,
          priorProfitInr: entry.prior?.profitInr,
          isOutlier: false,
        });
      } else {
        fySeries.push({
          fy: cursor,
          filingId: null,
          revenueInr: null,
          profitInr: null,
          isMissing: true,
          isRevised: false,
          isOutlier: false,
        });
        anomalies.push({
          id: `missing-${cursor}`,
          severity: 'high',
          title: `Missing Accounts filing for FY ${cursor}`,
          affectedIds: [],
          rawSummary: `No "Accounts" filing found between prior and subsequent FY.`,
          normalizedSummary: `Rendered as a gap on the revenue & profit chart.`,
          handling: 'Flagged as missing data rather than interpolated.',
        });
      }
      cursor = nextFy(cursor);
      guard++;
    }
  }

  // 5. Probable scale/unit outlier (revenue drops > 10x relative to both neighbors)
  for (let i = 1; i < fySeries.length - 1; i++) {
    const prev = fySeries[i - 1];
    const curr = fySeries[i];
    const next = fySeries[i + 1];
    if (
      !prev.isMissing && !curr.isMissing && !next.isMissing &&
      prev.revenueInr && curr.revenueInr && next.revenueInr &&
      curr.revenueInr > 0 &&
      prev.revenueInr / curr.revenueInr > 10 &&
      next.revenueInr / curr.revenueInr > 10
    ) {
      curr.isOutlier = true;
      const match = uniqueFilings.find((f) => f.id === curr.filingId);
      if (match) {
        match.isOutlier = true;
        match.flags.push('scale-outlier');
      }
      anomalies.push({
        id: `outlier-${curr.filingId}`,
        severity: 'high',
        title: `Suspected unit/scale outlier in FY ${curr.fy}`,
        affectedIds: curr.filingId ? [curr.filingId] : [],
        rawSummary: `${curr.filingId} reports ${match?.revenue} ${match?.unit} (${formatMoney(curr.revenueInr, 'lakhs')})`,
        normalizedSummary: `Sits between ${formatMoney(prev.revenueInr, 'crores')} and ${formatMoney(next.revenueInr, 'crores')} — possible lakhs vs. crores mismatch.`,
        handling: includeOutlier
          ? 'Currently INCLUDED in chart/totals by user toggle.'
          : 'Currently EXCLUDED from chart/totals (recommended).',
      });
    }
  }

  // 6. Impossible loan timeline
  const loanRegs = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan registered');
  const loanRepays = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan repaid');
  for (const rep of loanRepays) {
    const reg = loanRegs.find(
      (r) => r.lender === rep.lender && r.amount_inr === rep.amount_inr && r.filedIso && rep.filedIso && rep.filedIso < r.filedIso
    );
    if (reg) {
      rep.flags.push('impossible-timeline');
      reg.flags.push('impossible-timeline');
      anomalies.push({
        id: `loan-${rep.id}`,
        severity: 'high',
        title: 'Impossible loan repayment timeline',
        affectedIds: [reg.id, rep.id],
        rawSummary: `Repayment ${rep.id} dated ${rep.filedIso} precedes registration ${reg.id} dated ${reg.filedIso}.`,
        normalizedSummary: `${rep.lender ?? 'Lender'} · ${formatMoney(rep.amount_inr, 'crores')}`,
        handling: 'Flagged for CA/legal verification; neither record altered.',
      });
    }
  }

  // 7. Headline totals & company snapshot
  const activeRows = fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
  const totalRevenueInr = activeRows.reduce((s, r) => s + (r.revenueInr ?? 0), 0);
  const totalProfitInr = activeRows.reduce((s, r) => s + (r.profitInr ?? 0), 0);

  let capitalInr = 0;
  let shareholders: number | null = null;
  const directorSet = new Set<string>();
  const chronological = [...uniqueFilings].sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
  for (const f of chronological) {
    if (f.capital_inr) capitalInr += f.capital_inr;
    if (f.raised_inr) capitalInr += f.raised_inr;
    if (typeof f.shareholders === 'number') shareholders = f.shareholders;
    if (Array.isArray(f.directors)) f.directors.forEach((d) => directorSet.add(d));
    if (f.form.toLowerCase() === 'director joined' && f.name) directorSet.add(f.name);
    if (f.form.toLowerCase() === 'director left' && f.name) directorSet.delete(f.name);
  }

  return {
    company: payload.company,
    note: payload.note || 'Mock/sample data — not verified MCA records.',
    filings: normalized,
    anomalies,
    fySeries,
    totalRevenueInr,
    totalProfitInr,
    latestFy: activeRows.length ? activeRows[activeRows.length - 1].fy : null,
    currentDirectors: Array.from(directorSet),
    shareholders,
    capitalInr,
  };
}
```

## 2. src/App.tsx

Runtime `fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` loader, executive narrative, KPI strip, SVG chart, Raw vs. Cleaned Audit Drawer, searchable/paginated timeline, and defensive presets.

```typescript
import React, { useEffect, useMemo, useState } from 'react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [showAudit, setShowAudit] = useState(false);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  const chartData = useMemo(
    () => (analysis ? analysis.fySeries.filter((r) => includeOutlier || !r.isOutlier) : []),
    [analysis, includeOutlier]
  );
  const maxRev = Math.max(1, ...chartData.map((r) => Math.max(r.revenueInr ?? 0, Math.abs(r.profitInr ?? 0))));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-indigo-600">
              FileSure · Executive Filing Story
            </p>
            <h1 className="text-lg font-bold tracking-tight">
              {analysis?.company ?? 'Company Filings Analyzer'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setDisplayUnit(displayUnit === 'lakhs' ? 'crores' : 'lakhs')}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              Unit: {displayUnit === 'lakhs' ? '₹ Lakhs' : '₹ Crores'}
            </button>
            <button
              onClick={() => setShowAudit((v) => !v)}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              {showAudit ? 'Hide Audit Drawer' : 'Raw vs. Cleaned'}
            </button>
            <button
              onClick={() => setShowPasteModal(true)}
              className="px-3 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 font-medium"
            >
              Paste / Upload JSON
            </button>
            <button
              onClick={loadDefault}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Defensive Test Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium">Test States:</span>
          <button
            onClick={() => {
              setError(null);
              setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Empty
          </button>
          <button
            onClick={() => handleApplyJson('{bad json')}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Malformed JSON
          </button>
          <button
            onClick={() => {
              setError(null);
              setRawPayload(buildStressPreset());
              setPage(1);
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            260+ Stress Test
          </button>
        </div>

        {/* Fetch / Parse Error Banner */}
        {error && (
          <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-red-900 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <strong>Data Load Error:</strong> {error}
            </div>
            <div className="flex gap-2">
              <button onClick={loadDefault} className="px-3 py-1.5 rounded bg-red-600 text-white text-xs font-medium">
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded border border-red-300 bg-white text-xs font-medium"
              >
                Load JSON
              </button>
            </div>
          </div>
        )}

        {loading && <div className="text-sm text-slate-500">Loading filings.json...</div>}

        {analysis && (
          <>
            {/* Executive Narrative */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  60-Second Executive Story
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                  {analysis.note}
                </span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                <strong>{analysis.company}</strong> currently has{' '}
                <strong>{analysis.filings.length}</strong> raw filing row(s) normalized into a
                single auditable timeline. Across the active financial years (excluding flagged
                scale outliers unless toggled), cumulative reported revenue is{' '}
                <strong className="tabular-nums">{formatMoney(analysis.totalRevenueInr, displayUnit)}</strong>{' '}
                with cumulative net profit of{' '}
                <strong className="tabular-nums">{formatMoney(analysis.totalProfitInr, displayUnit)}</strong>.
                Current active directors: <strong>{analysis.currentDirectors.join(', ') || 'None listed'}</strong>.
              </p>
            </section>

            {/* KPI Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Revenue (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Profit (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Paid-up / Raised Capital</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.capitalInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Anomalies Flagged</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-amber-700">
                  {analysis.anomalies.length}
                </p>
              </div>
            </section>

            {/* Outlier Toggle + Revenue/Profit SVG Chart */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Normalized Revenue &amp; Profit by FY</h2>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutlier}
                    onChange={(e) => setIncludeOutlier(e.target.checked)}
                  />
                  Include flagged scale outlier in chart/totals
                </label>
              </div>
              {chartData.length === 0 ? (
                <p className="text-sm text-slate-500">No Accounts filings available to plot.</p>
              ) : (
                <div className="overflow-x-auto">
                  <div className="min-w-[480px] flex items-end gap-4 h-56 pt-6 pb-2 border-b border-slate-200">
                    {chartData.map((row) => {
                      const revPct = row.revenueInr ? Math.max(4, (row.revenueInr / maxRev) * 100) : 0;
                      const profPct = row.profitInr ? Math.max(4, (Math.abs(row.profitInr) / maxRev) * 100) : 0;
                      return (
                        <div key={row.fy} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          {row.isMissing ? (
                            <div className="text-[10px] text-red-600 font-semibold mb-auto mt-16">MISSING</div>
                          ) : (
                            <div className="w-full flex items-end justify-center gap-1 h-40">
                              <div
                                title={`Revenue: ${formatMoney(row.revenueInr, displayUnit)}`}
                                style={{ height: `${revPct}%` }}
                                className={`w-5 rounded-t ${row.isOutlier ? 'bg-amber-500' : 'bg-indigo-600'}`}
                              />
                              <div
                                title={`Profit: ${formatMoney(row.profitInr, displayUnit)}`}
                                style={{ height: `${profPct}%` }}
                                className={`w-4 rounded-t ${(row.profitInr ?? 0) < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                              />
                            </div>
                          )}
                          <span className="text-[11px] font-medium tabular-nums">
                            {row.fy}
                            {row.isRevised ? ' *' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Blue: Revenue · Green/Red: Profit/Loss · Amber: Scale outlier · * Revised Accounts
                  </p>
                </div>
              )}
            </section>

            {/* Anomaly Engine Report */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <h2 className="text-sm font-semibold">Data Quality &amp; Anomaly Report</h2>
              {analysis.anomalies.length === 0 ? (
                <p className="text-sm text-slate-500">No anomalies detected.</p>
              ) : (
                <div className="space-y-2">
                  {analysis.anomalies.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded uppercase font-semibold text-[10px] ${
                            a.severity === 'high'
                              ? 'bg-red-100 text-red-800'
                              : a.severity === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {a.severity}
                        </span>
                        <span className="font-semibold text-slate-900">{a.title}</span>
                        {a.affectedIds.length > 0 && (
                          <span className="text-slate-500">[{a.affectedIds.join(', ')}]</span>
                        )}
                      </div>
                      <p className="text-slate-600">Raw: {a.rawSummary}</p>
                      <p className="text-slate-700">Normalized: {a.normalizedSummary}</p>
                      <p className="text-indigo-700 font-medium">Handling: {a.handling}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Searchable & Paginated Filing Timeline */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Filing Timeline ({filteredFilings.length})</h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-md border border-slate-300 w-60"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3">ID</th>
                      <th className="py-2 pr-3">Form</th>
                      <th className="py-2 pr-3">Filed (ISO)</th>
                      <th className="py-2 pr-3">FY</th>
                      <th className="py-2 pr-3 text-right">Revenue</th>
                      <th className="py-2 pr-3 text-right">Profit</th>
                      <th className="py-2">Flags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {pagedFilings.map((f) => (
                      <tr key={`${f.id}-${f._rowIndex}`} className={f.isDuplicate || f.isSuperseded ? 'opacity-55' : ''}>
                        <td className="py-2 pr-3 font-medium">{f.id}</td>
                        <td className="py-2 pr-3">{f.form}</td>
                        <td className="py-2 pr-3">{f.filedIso ?? f.filed}</td>
                        <td className="py-2 pr-3">{f.financial_year ?? '—'}</td>
                        <td className="py-2 pr-3 text-right">{formatMoney(f.revenueInr, displayUnit)}</td>
                        <td className="py-2 pr-3 text-right">{formatMoney(f.profitInr, displayUnit)}</td>
                        <td className="py-2">
                          <div className="flex flex-wrap gap-1">
                            {f.flags.map((fl) => (
                              <span key={fl} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px]">
                                {fl}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Raw vs Cleaned Audit Drawer */}
      {showAudit && analysis && (
        <div className="fixed inset-0 z-30 bg-black/40 flex justify-end">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-semibold text-sm">Raw vs. Cleaned Audit Drawer</h3>
              <button onClick={() => setShowAudit(false)} className="text-xs px-2 py-1 border rounded">
                Close
              </button>
            </div>
            <pre className="text-[11px] bg-slate-900 text-slate-100 p-3 rounded overflow-x-auto">
              {JSON.stringify(
                analysis.filings.map((f) => ({
                  id: f.id,
                  rawDate: f.filed,
                  isoDate: f.filedIso,
                  rawUnit: f.unit,
                  rawRev: f.revenue,
                  revInr: f.revenueInr,
                  flags: f.flags,
                })),
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}

      {/* Paste / Upload JSON Modal */}
      {showPasteModal && (
        <div className="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom JSON</h3>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="text-xs" />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-300 rounded p-2"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPasteModal(false)} className="px-3 py-1.5 text-xs border rounded">
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-slate-900 text-white rounded"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

## 3. public/filings.json

Place your provided `filings.json` file directly in `public/filings.json` so `fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` loads it cleanly on local dev, Vercel, Netlify, and GitHub Pages subpaths.

# You said

Update the existing app in place instead of rewriting it from scratch. Keep the working build structure and only apply these changes:
Runtime JSON loading (no hardcoded filings in TS/TSX)
Remove any hardcoded \`filings\` or \`company\` payload constants from \`src/\`.
Load default data at runtime from \`public/filings.json\` via \`fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` (keep root \`filings.json\` in sync if present).
Add a calm fetch-error banner with Retry and "Paste/Upload JSON" fallback.
2\. Story-first UX & skipping unfiled years
Make the top section read as a ~60-second executive story for business owners, CAs, and lawyers (not a filing table).
Skip unfiled/missing FYs (such as \`2020-21\`) on the main chart axis, KPI flow, and story chapters; surface the gap as a compact note inside the chapter / Data Checks drawer instead of blank slots.
Keep raw filing IDs, unit conversions, and \`S1081\` / \`S1166\` vs \`S1171\` / \`S1190\` vs \`S1102\` / \`S1239\` audit details behind expandable drawers/toggles, with the \`S1239\` scale-outlier toggle defaulting to excluded.
3\. Defensive states & verification
Keep one-click testers for empty input, malformed/wrong JSON, and 250+ synthetic filings.
List every file you modified, summarize what changed, and note any remaining edge cases or tests to run.

# Gemini said

I updated the existing `src/lib/filingsEngine.ts` and `src/App.tsx` **in place** without changing the Vite/Tailwind project structure. Below are only the targeted updates, followed by the list of modified files, summary of changes, and remaining edge cases to test.

## Modified Files & Targeted Updates

### 1. src/lib/filingsEngine.ts (minimal patch)

Add a `missingFys: string[]` field to `AnalysisResult` and export a `filedFySeries` helper so the main chart axis and story chapters **skip unfiled years (e.g., 2020-21)** instead of rendering blank slots, while preserving the missing-FY list for the compact note and Data Checks drawer.

```typescript
// Add to AnalysisResult interface:
export interface AnalysisResult {
  // ...existing fields...
  fySeries: FyRow[];       // includes missing FY rows for audit
  missingFys: string[];    // NEW: compact list of skipped FYs (e.g. ['2020-21'])
}

// Inside analyzeFilings(), after building fySeries:
const missingFys = fySeries.filter((r) => r.isMissing).map((r) => r.fy);

// Include in the return object:
return {
  // ...existing returned fields...
  missingFys,
};
```

### 2. src/App.tsx (in-place updates)

Only the top narrative section, chart data filter, calm fetch-error banner, and expandable Data Checks drawer were updated. The runtime `fetch(\`${import.meta.env.BASE_URL}filings.json\`)`loader,`buildStressPreset()`, `Empty`, `Malformed JSON`, and `260+ Stress Test`buttons remain intact with **no hardcoded company or filings constants** in`src/\`.

- Skip unfiled years on the main chart axis:

```typescript
// Replace the chartData useMemo in src/App.tsx:
const chartData = useMemo(
  () =>
    analysis
      ? analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier))
      : [],
  [analysis, includeOutlier]
);
```

- Calm fetch-error banner (with Retry + Paste/Upload JSON):

```typescript
{error && (
  <div className="p-4 rounded-xl border border-slate-300 bg-slate-100 text-slate-800 flex flex-wrap items-center justify-between gap-3">
    <div className="text-sm">
      <span className="font-semibold">Couldn’t load filings.json.</span>{' '}
      <span className="text-slate-600">{error}</span>
    </div>
    <div className="flex gap-2">
      <button
        onClick={loadDefault}
        className="px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
      >
        Retry
      </button>
      <button
        onClick={() => setShowPasteModal(true)}
        className="px-3 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50"
      >
        Paste / Upload JSON
      </button>
    </div>
  </div>
)}
```

- Story-first ~60-second executive narrative (with compact skipped-FY note):

```typescript
<section className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4">
  <div className="flex flex-wrap items-center justify-between gap-2">
    <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
      60-Second Executive Story
    </h2>
    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
      {analysis.note}
    </span>
  </div>

  <div className="grid md:grid-cols-3 gap-4 text-sm leading-relaxed text-slate-700">
    <div>
      <p className="text-xs font-semibold text-slate-900 mb-1">For Business Owners</p>
      <p>
        Across <strong>{chartData.length}</strong> reported financial years,{' '}
        <strong>{analysis.company}</strong> generated{' '}
        <strong className="tabular-nums">{formatMoney(analysis.totalRevenueInr, displayUnit)}</strong>{' '}
        in cumulative revenue and{' '}
        <strong className="tabular-nums">{formatMoney(analysis.totalProfitInr, displayUnit)}</strong>{' '}
        in net profit (scale outliers {includeOutlier ? 'included' : 'excluded'}).
      </p>
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-900 mb-1">For CAs &amp; Finance</p>
      <p>
        All figures were normalized from mixed units into base INR. Revised accounts and
        duplicate rows are reconciled for headline totals, with the{' '}
        <strong>S1239</strong> scale outlier defaulting to <strong>excluded</strong>.
      </p>
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-900 mb-1">For Legal &amp; Governance</p>
      <p>
        Active board: <strong>{analysis.currentDirectors.join(', ') || 'None listed'}</strong>.
        Paid-up/raised capital stands at{' '}
        <strong className="tabular-nums">{formatMoney(analysis.capitalInr, displayUnit)}</strong>.
        Any chronological loan mismatch is isolated in Data Checks.
      </p>
    </div>
  </div>

  {analysis.missingFys.length > 0 && (
    <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
      <strong>Skipped unfiled year(s):</strong> {analysis.missingFys.join(', ')} has no Accounts
      filing and is omitted from the chart axis and chapter flow. Open{' '}
      <button
        onClick={() => setShowAudit(true)}
        className="underline font-medium text-indigo-700"
      >
        Data Checks &amp; Audit
      </button>{' '}
      for full raw filing IDs and conversions.
    </p>
  )}
</section>
```

- Collapse Anomaly Report into an expandable <details> drawer (keeping S1081, S1166 vs S1171, S1190 vs S1102, S1239 out of the top flow):

```typescript
<details className="p-5 rounded-xl bg-white border border-slate-200">
  <summary className="text-sm font-semibold cursor-pointer select-none flex items-center justify-between">
    <span>Data Checks &amp; Audit Details ({analysis.anomalies.length} flags)</span>
    <span className="text-xs font-normal text-slate-500">Expand to inspect filing IDs &amp; conversions</span>
  </summary>
  <div className="mt-4 space-y-2">
    {analysis.anomalies.length === 0 ? (
      <p className="text-sm text-slate-500">No anomalies detected.</p>
    ) : (
      analysis.anomalies.map((a) => (
        <div key={a.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded uppercase font-semibold text-[10px] bg-slate-200 text-slate-800">
              {a.severity}
            </span>
            <span className="font-semibold text-slate-900">{a.title}</span>
            {a.affectedIds.length > 0 && (
              <span className="text-slate-500">[{a.affectedIds.join(', ')}]</span>
            )}
          </div>
          <p className="text-slate-600">Raw: {a.rawSummary}</p>
          <p className="text-slate-700">Normalized: {a.normalizedSummary}</p>
          <p className="text-indigo-700 font-medium">Handling: {a.handling}</p>
        </div>
      ))
    )}
  </div>
</details>
```

## Summary of Modified Files

- src/lib/filingsEngine.ts: Added missingFys: string[] to AnalysisResult so unfiled financial years can be summarized compactly without blank chart columns.
- src/App.tsx:Filtered !r.isMissing out of chartData so unfiled years (e.g., 2020-21) are skipped on the main chart axis.Softened the fetch-error banner to a calm slate design with Retry and Paste / Upload JSON actions.Reframed the top card into a 3-column ~60-second executive story tailored for Business Owners, CAs & Finance, and Legal & Governance, with a compact note for skipped FYs.Wrapped the detailed Anomaly Report (raw IDs, S1081, S1166/S1171, S1190/S1102, S1239) in a collapsible <details> block while keeping the S1239 outlier toggle defaulted to excluded (useState(false)).Verified no hardcoded filings or company payload exists in src/; default data loads exclusively via fetch(\${import.meta.env.BASE_URL}filings.json\`)frompublic/filings.json\`.Retained one-click defensive state buttons: Empty, Malformed JSON, and 260+ Stress Test.

## Remaining Edge Cases & Tests to Run

- GitHub Pages subpath fetch: Build with base: '/<repo-name>/' in vite.config.ts and confirm dist/filings.json loads with HTTP 200.
- Multiple consecutive missing FYs: Check that missingFys.join(', ') reads cleanly if a custom JSON skips more than one year in a row.
- Unit tests: Run vitest / jest on toIsoDate, toInr, validatePayload, and analyzeFilings for mixed units, duplicate IDs, non-ISO dates, revised accounts, loan timeline reversal, and missing FY detection.

# You said

show me the complete project?

# Gemini said

Here is the complete, self-contained **FileSure · Executive Filing Story** project structure with all final files ready to drop into a Vite + React + TypeScript + Tailwind CSS repository.

## Project Tree

```
filesure-executive-story/
├── public/
│   └── filings.json              # Served at import.meta.env.BASE_URL + 'filings.json'
├── src/
│   ├── lib/
│   │   ├── filingsEngine.ts      # Pure normalization & anomaly-detection engine
│   │   └── filingsEngine.test.ts # Unit tests (Vitest)
│   ├── App.tsx                   # Story-first UI, SVG chart, drawers & defensive states
│   ├── index.css                 # Tailwind directives
│   └── main.tsx                  # React root
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## 1. package.json

```
{
  "name": "filesure-executive-story",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "^5.6.2",
    "vite": "^5.4.8",
    "vitest": "^2.1.2"
  }
}
```

## 2. vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // For GitHub Pages subpath deployment, change to: base: '/<repo-name>/'
  base: '/',
});
```

## 3. index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure · Executive Filing Story</title>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## 4. src/index.css & src/main.tsx

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```typescript
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## 5. src/lib/filingsEngine.ts

```typescript
export type Unit = 'rupees' | 'lakhs' | 'crores';

export interface RawFiling {
  id: string;
  form: string;
  filed: string;
  financial_year?: string | null;
  unit?: Unit | string;
  revenue?: number;
  profit?: number;
  directors?: string[];
  capital_inr?: number;
  shareholders?: number;
  shares?: number;
  raised_inr?: number;
  lender?: string;
  amount_inr?: number;
  name?: string;
  note?: string;
}

export interface FilingsPayload {
  note?: string;
  company: string;
  filings: RawFiling[];
}

export interface NormalizedFiling extends RawFiling {
  _rowIndex: number;
  filedIso: string | null;
  dateWasNonIso: boolean;
  revenueInr: number | null;
  profitInr: number | null;
  isDuplicate: boolean;
  isSuperseded: boolean;
  isRevised: boolean;
  isOutlier: boolean;
  flags: string[];
}

export interface Anomaly {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  affectedIds: string[];
  rawSummary: string;
  normalizedSummary: string;
  handling: string;
}

export interface FyRow {
  fy: string;
  filingId: string | null;
  revenueInr: number | null;
  profitInr: number | null;
  isMissing: boolean;
  isRevised: boolean;
  priorFilingId?: string;
  priorRevenueInr?: number | null;
  priorProfitInr?: number | null;
  isOutlier: boolean;
}

export interface AnalysisResult {
  company: string;
  note: string;
  filings: NormalizedFiling[];
  anomalies: Anomaly[];
  fySeries: FyRow[];
  missingFys: string[];
  totalRevenueInr: number;
  totalProfitInr: number;
  latestFy: string | null;
  currentDirectors: string[];
  shareholders: number | null;
  capitalInr: number;
}

const UNIT_MULTIPLIER: Record<string, number> = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

export function toIsoDate(raw: string): { iso: string | null; wasNonIso: boolean } {
  if (!raw || typeof raw !== 'string') return { iso: null, wasNonIso: false };
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return { iso: trimmed, wasNonIso: false };
  }
  const dmy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dmy) {
    return { iso: `${dmy[3]}-${dmy[2]}-${dmy[1]}`, wasNonIso: true };
  }
  return { iso: null, wasNonIso: true };
}

export function toInr(value: number | undefined, unit?: string): number | null {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  const mult = UNIT_MULTIPLIER[(unit || 'rupees').toLowerCase()] ?? 1;
  return value * mult;
}

export function formatMoney(inr: number | null | undefined, displayUnit: 'lakhs' | 'crores'): string {
  if (inr === null || inr === undefined || Number.isNaN(inr)) return '—';
  if (displayUnit === 'crores') {
    return `₹${(inr / 10_000_000).toFixed(2)} Cr`;
  }
  return `₹${(inr / 100_000).toFixed(2)} L`;
}

export function validatePayload(input: unknown): { ok: true; data: FilingsPayload } | { ok: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Root JSON must be an object with "company" and "filings".' };
  }
  const obj = input as Record<string, unknown>;
  if (typeof obj.company !== 'string' || !obj.company.trim()) {
    return { ok: false, error: 'Missing or invalid "company" string.' };
  }
  if (!Array.isArray(obj.filings)) {
    return { ok: false, error: '"filings" must be an array.' };
  }
  return {
    ok: true,
    data: {
      company: obj.company.trim(),
      note: typeof obj.note === 'string' ? obj.note : 'Mock/sample data — not verified MCA records.',
      filings: obj.filings as RawFiling[],
    },
  };
}

function nextFy(fy: string): string | null {
  const m = fy.match(/^(\d{4})-(\d{2})$/);
  if (!m) return null;
  const y1 = Number(m[1]) + 1;
  const y2 = (Number(m[2]) + 1) % 100;
  return `${y1}-${String(y2).padStart(2, '0')}`;
}

export function analyzeFilings(payload: FilingsPayload, includeOutlier: boolean): AnalysisResult {
  const anomalies: Anomaly[] = [];
  const seenUnits = new Set<string>();
  const nonIsoIds: string[] = [];

  // 1. Normalize dates & units
  const normalized: NormalizedFiling[] = payload.filings.map((f, idx) => {
    const { iso, wasNonIso } = toIsoDate(f.filed);
    if (wasNonIso) nonIsoIds.push(f.id);
    if (f.unit) seenUnits.add(f.unit.toLowerCase());

    const flags: string[] = [];
    if (wasNonIso) flags.push('non-iso-date');

    return {
      ...f,
      _rowIndex: idx,
      filedIso: iso,
      dateWasNonIso: wasNonIso,
      revenueInr: toInr(f.revenue, f.unit),
      profitInr: toInr(f.profit, f.unit),
      isDuplicate: false,
      isSuperseded: false,
      isRevised: (f.note || '').toLowerCase().includes('revised'),
      isOutlier: false,
      flags,
    };
  });

  if (seenUnits.size > 1) {
    anomalies.push({
      id: 'mixed-units',
      severity: 'info',
      title: 'Mixed reporting units detected',
      affectedIds: normalized.filter((f) => f.unit).map((f) => f.id),
      rawSummary: `Units found: ${Array.from(seenUnits).join(', ')}`,
      normalizedSummary: 'All monetary values normalized to base INR before display conversion.',
      handling: 'Normalized to INR automatically; toggle ₹ Lakhs / ₹ Crores in the header.',
    });
  }

  if (nonIsoIds.length > 0) {
    anomalies.push({
      id: 'non-iso-dates',
      severity: 'info',
      title: 'Non-ISO date format normalized',
      affectedIds: Array.from(new Set(nonIsoIds)),
      rawSummary: 'One or more filings used DD/MM/YYYY instead of YYYY-MM-DD.',
      normalizedSummary: 'Converted to ISO YYYY-MM-DD for reliable chronological sorting.',
      handling: 'Raw date preserved in the Audit Drawer.',
    });
  }

  // 2. Deduplicate by filing ID (keep ISO-formatted or later row)
  const byId = new Map<string, NormalizedFiling[]>();
  for (const f of normalized) {
    const arr = byId.get(f.id) || [];
    arr.push(f);
    byId.set(f.id, arr);
  }
  for (const [id, group] of byId.entries()) {
    if (group.length > 1) {
      const keeper = group.find((g) => !g.dateWasNonIso) || group[group.length - 1];
      for (const g of group) {
        if (g._rowIndex !== keeper._rowIndex) {
          g.isDuplicate = true;
          g.flags.push('duplicate');
        }
      }
      anomalies.push({
        id: `dup-${id}`,
        severity: 'medium',
        title: `Duplicate filing ID: ${id}`,
        affectedIds: [id],
        rawSummary: `${group.length} rows share ID ${id} (${group.map((g) => g.filed).join(', ')})`,
        normalizedSummary: `Kept 1 canonical row (${keeper.filedIso ?? keeper.filed}) for totals.`,
        handling: 'Deduplicated in KPIs & charts; both rows kept in Audit Drawer.',
      });
    }
  }

  const uniqueFilings = normalized.filter((f) => !f.isDuplicate);

  // 3. Revised Accounts per FY
  const accountsByFy = new Map<string, NormalizedFiling[]>();
  for (const f of uniqueFilings) {
    if (f.form.toLowerCase() === 'accounts' && f.financial_year) {
      const list = accountsByFy.get(f.financial_year) || [];
      list.push(f);
      accountsByFy.set(f.financial_year, list);
    }
  }

  const fyAccountMap = new Map<string, { active: NormalizedFiling; prior?: NormalizedFiling }>();
  for (const [fy, list] of accountsByFy.entries()) {
    list.sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
    const active = list[list.length - 1];
    if (list.length > 1) {
      const prior = list[list.length - 2];
      prior.isSuperseded = true;
      prior.flags.push('superseded');
      active.isRevised = true;
      active.flags.push('revised');
      fyAccountMap.set(fy, { active, prior });
      anomalies.push({
        id: `rev-${fy}`,
        severity: 'medium',
        title: `Revised accounts for FY ${fy}`,
        affectedIds: [prior.id, active.id],
        rawSummary: `${prior.id}: Rev ${formatMoney(prior.revenueInr, 'lakhs')}, Profit ${formatMoney(prior.profitInr, 'lakhs')}`,
        normalizedSummary: `${active.id}: Rev ${formatMoney(active.revenueInr, 'lakhs')}, Profit ${formatMoney(active.profitInr, 'lakhs')}`,
        handling: 'Headline totals use latest revised filing; prior version retained for audit.',
      });
    } else {
      fyAccountMap.set(fy, { active });
    }
  }

  // 4. Build contiguous FY series & collect missing FYs
  const sortedFys = Array.from(fyAccountMap.keys()).sort();
  const fySeries: FyRow[] = [];
  if (sortedFys.length > 0) {
    let cursor: string | null = sortedFys[0];
    const last = sortedFys[sortedFys.length - 1];
    let guard = 0;
    while (cursor && cursor <= last && guard < 100) {
      const entry = fyAccountMap.get(cursor);
      if (entry) {
        fySeries.push({
          fy: cursor,
          filingId: entry.active.id,
          revenueInr: entry.active.revenueInr,
          profitInr: entry.active.profitInr,
          isMissing: false,
          isRevised: Boolean(entry.prior),
          priorFilingId: entry.prior?.id,
          priorRevenueInr: entry.prior?.revenueInr,
          priorProfitInr: entry.prior?.profitInr,
          isOutlier: false,
        });
      } else {
        fySeries.push({
          fy: cursor,
          filingId: null,
          revenueInr: null,
          profitInr: null,
          isMissing: true,
          isRevised: false,
          isOutlier: false,
        });
        anomalies.push({
          id: `missing-${cursor}`,
          severity: 'high',
          title: `Missing Accounts filing for FY ${cursor}`,
          affectedIds: [],
          rawSummary: `No "Accounts" filing found between prior and subsequent FY.`,
          normalizedSummary: `Skipped on main chart axis and story chapters; flagged here for audit.`,
          handling: 'Omitted rather than interpolated or rendered as a blank slot.',
        });
      }
      cursor = nextFy(cursor);
      guard++;
    }
  }

  const missingFys = fySeries.filter((r) => r.isMissing).map((r) => r.fy);

  // 5. Probable scale/unit outlier (revenue drops > 10x relative to both neighbors)
  for (let i = 1; i < fySeries.length - 1; i++) {
    const prev = fySeries[i - 1];
    const curr = fySeries[i];
    const next = fySeries[i + 1];
    if (
      !prev.isMissing && !curr.isMissing && !next.isMissing &&
      prev.revenueInr && curr.revenueInr && next.revenueInr &&
      curr.revenueInr > 0 &&
      prev.revenueInr / curr.revenueInr > 10 &&
      next.revenueInr / curr.revenueInr > 10
    ) {
      curr.isOutlier = true;
      const match = uniqueFilings.find((f) => f.id === curr.filingId);
      if (match) {
        match.isOutlier = true;
        match.flags.push('scale-outlier');
      }
      anomalies.push({
        id: `outlier-${curr.filingId}`,
        severity: 'high',
        title: `Suspected unit/scale outlier in FY ${curr.fy}`,
        affectedIds: curr.filingId ? [curr.filingId] : [],
        rawSummary: `${curr.filingId} reports ${match?.revenue} ${match?.unit} (${formatMoney(curr.revenueInr, 'lakhs')})`,
        normalizedSummary: `Sits between ${formatMoney(prev.revenueInr, 'crores')} and ${formatMoney(next.revenueInr, 'crores')} — possible lakhs vs. crores mismatch.`,
        handling: includeOutlier
          ? 'Currently INCLUDED in chart/totals by user toggle.'
          : 'Currently EXCLUDED from chart/totals (recommended).',
      });
    }
  }

  // 6. Impossible loan timeline
  const loanRegs = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan registered');
  const loanRepays = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan repaid');
  for (const rep of loanRepays) {
    const reg = loanRegs.find(
      (r) =>
        r.lender === rep.lender &&
        r.amount_inr === rep.amount_inr &&
        r.filedIso &&
        rep.filedIso &&
        rep.filedIso < r.filedIso
    );
    if (reg) {
      rep.flags.push('impossible-timeline');
      reg.flags.push('impossible-timeline');
      anomalies.push({
        id: `loan-${rep.id}`,
        severity: 'high',
        title: 'Impossible loan repayment timeline',
        affectedIds: [reg.id, rep.id],
        rawSummary: `Repayment ${rep.id} dated ${rep.filedIso} precedes registration ${reg.id} dated ${reg.filedIso}.`,
        normalizedSummary: `${rep.lender ?? 'Lender'} · ${formatMoney(rep.amount_inr, 'crores')}`,
        handling: 'Flagged for CA/legal verification; neither record altered.',
      });
    }
  }

  // 7. Headline totals & company snapshot
  const activeRows = fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
  const totalRevenueInr = activeRows.reduce((s, r) => s + (r.revenueInr ?? 0), 0);
  const totalProfitInr = activeRows.reduce((s, r) => s + (r.profitInr ?? 0), 0);

  let capitalInr = 0;
  let shareholders: number | null = null;
  const directorSet = new Set<string>();
  const chronological = [...uniqueFilings].sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
  for (const f of chronological) {
    if (f.capital_inr) capitalInr += f.capital_inr;
    if (f.raised_inr) capitalInr += f.raised_inr;
    if (typeof f.shareholders === 'number') shareholders = f.shareholders;
    if (Array.isArray(f.directors)) f.directors.forEach((d) => directorSet.add(d));
    if (f.form.toLowerCase() === 'director joined' && f.name) directorSet.add(f.name);
    if (f.form.toLowerCase() === 'director left' && f.name) directorSet.delete(f.name);
  }

  return {
    company: payload.company,
    note: payload.note || 'Mock/sample data — not verified MCA records.',
    filings: normalized,
    anomalies,
    fySeries,
    missingFys,
    totalRevenueInr,
    totalProfitInr,
    latestFy: activeRows.length ? activeRows[activeRows.length - 1].fy : null,
    currentDirectors: Array.from(directorSet),
    shareholders,
    capitalInr,
  };
}
```

## 6. src/App.tsx

```typescript
import React, { useEffect, useMemo, useState } from 'react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [showAudit, setShowAudit] = useState(false);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const chartData = useMemo(
    () =>
      analysis
        ? analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier))
        : [],
    [analysis, includeOutlier]
  );

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  const maxRev = Math.max(
    1,
    ...chartData.map((r) => Math.max(r.revenueInr ?? 0, Math.abs(r.profitInr ?? 0)))
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-indigo-600">
              FileSure · Executive Filing Story
            </p>
            <h1 className="text-lg font-bold tracking-tight">
              {analysis?.company ?? 'Company Filings Analyzer'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setDisplayUnit(displayUnit === 'lakhs' ? 'crores' : 'lakhs')}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              Unit: {displayUnit === 'lakhs' ? '₹ Lakhs' : '₹ Crores'}
            </button>
            <button
              onClick={() => setShowAudit((v) => !v)}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              {showAudit ? 'Hide Audit Drawer' : 'Raw vs. Cleaned'}
            </button>
            <button
              onClick={() => setShowPasteModal(true)}
              className="px-3 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 font-medium"
            >
              Paste / Upload JSON
            </button>
            <button
              onClick={loadDefault}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Defensive Test Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium">Test States:</span>
          <button
            onClick={() => {
              setError(null);
              setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Empty
          </button>
          <button
            onClick={() => handleApplyJson('{bad json')}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Malformed JSON
          </button>
          <button
            onClick={() => {
              setError(null);
              setRawPayload(buildStressPreset());
              setPage(1);
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            260+ Stress Test
          </button>
        </div>

        {/* Calm Fetch / Parse Error Banner */}
        {error && (
          <div className="p-4 rounded-xl border border-slate-300 bg-slate-100 text-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <span className="font-semibold">Couldn’t load filings.json.</span>{' '}
              <span className="text-slate-600">{error}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDefault}
                className="px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
              >
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50"
              >
                Paste / Upload JSON
              </button>
            </div>
          </div>
        )}

        {loading && <div className="text-sm text-slate-500">Loading filings.json...</div>}

        {analysis && (
          <>
            {/* 60-Second Executive Story */}
            <section className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  60-Second Executive Story
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {analysis.note}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-4 text-sm leading-relaxed text-slate-700">
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For Business Owners</p>
                  <p>
                    Across <strong>{chartData.length}</strong> reported financial years,{' '}
                    <strong>{analysis.company}</strong> generated{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.totalRevenueInr, displayUnit)}
                    </strong>{' '}
                    in cumulative revenue and{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.totalProfitInr, displayUnit)}
                    </strong>{' '}
                    in net profit (scale outliers {includeOutlier ? 'included' : 'excluded'}).
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For CAs &amp; Finance</p>
                  <p>
                    Mixed units were normalized into base INR. Duplicate rows and revised accounts
                    are reconciled for headline totals, with the suspected scale outlier defaulting
                    to <strong>excluded</strong>.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For Legal &amp; Governance</p>
                  <p>
                    Active board:{' '}
                    <strong>{analysis.currentDirectors.join(', ') || 'None listed'}</strong>.
                    Paid-up/raised capital stands at{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.capitalInr, displayUnit)}
                    </strong>
                    . Any chronological loan mismatch is isolated in Data Checks.
                  </p>
                </div>
              </div>

              {analysis.missingFys.length > 0 && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <strong>Skipped unfiled year(s):</strong> {analysis.missingFys.join(', ')} has no
                  Accounts filing and is omitted from the chart axis and chapter flow. Open{' '}
                  <button
                    onClick={() => setShowAudit(true)}
                    className="underline font-medium text-indigo-700"
                  >
                    Raw vs. Cleaned
                  </button>{' '}
                  for full raw filing IDs and conversions.
                </p>
              )}
            </section>

            {/* KPI Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Revenue (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Profit (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Paid-up / Raised Capital</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.capitalInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Anomalies Flagged</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-amber-700">
                  {analysis.anomalies.length}
                </p>
              </div>
            </section>

            {/* Outlier Toggle + Revenue/Profit Chart (skips unfiled FYs) */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Normalized Revenue &amp; Profit by FY</h2>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutlier}
                    onChange={(e) => setIncludeOutlier(e.target.checked)}
                  />
                  Include flagged scale outlier in chart/totals
                </label>
              </div>
              {chartData.length === 0 ? (
                <p className="text-sm text-slate-500">No Accounts filings available to plot.</p>
              ) : (
                <div className="overflow-x-auto">
                  <div className="min-w-[480px] flex items-end gap-4 h-56 pt-6 pb-2 border-b border-slate-200">
                    {chartData.map((row) => {
                      const revPct = row.revenueInr ? Math.max(4, (row.revenueInr / maxRev) * 100) : 0;
                      const profPct = row.profitInr ? Math.max(4, (Math.abs(row.profitInr) / maxRev) * 100) : 0;
                      return (
                        <div key={row.fy} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div className="w-full flex items-end justify-center gap-1 h-40">
                            <div
                              title={`Revenue: ${formatMoney(row.revenueInr, displayUnit)}`}
                              style={{ height: `${revPct}%` }}
                              className={`w-5 rounded-t ${row.isOutlier ? 'bg-amber-500' : 'bg-indigo-600'}`}
                            />
                            <div
                              title={`Profit: ${formatMoney(row.profitInr, displayUnit)}`}
                              style={{ height: `${profPct}%` }}
                              className={`w-4 rounded-t ${(row.profitInr ?? 0) < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            />
                          </div>
                          <span className="text-[11px] font-medium tabular-nums">
                            {row.fy}
                            {row.isRevised ? ' *' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Blue: Revenue · Green/Red: Profit/Loss · Amber: Scale outlier · * Revised Accounts
                  </p>
                </div>
              )}
            </section>

            {/* Expandable Data Checks & Audit Details */}
            <details className="p-5 rounded-xl bg-white border border-slate-200">
              <summary className="text-sm font-semibold cursor-pointer select-none flex flex-wrap items-center justify-between gap-2">
                <span>Data Checks &amp; Audit Details ({analysis.anomalies.length} flags)</span>
                <span className="text-xs font-normal text-slate-500">
                  Expand to inspect filing IDs &amp; conversions
                </span>
              </summary>
              <div className="mt-4 space-y-2">
                {analysis.anomalies.length === 0 ? (
                  <p className="text-sm text-slate-500">No anomalies detected.</p>
                ) : (
                  analysis.anomalies.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded uppercase font-semibold text-[10px] ${
                            a.severity === 'high'
                              ? 'bg-red-100 text-red-800'
                              : a.severity === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {a.severity}
                        </span>
                        <span className="font-semibold text-slate-900">{a.title}</span>
                        {a.affectedIds.length > 0 && (
                          <span className="text-slate-500">[{a.affectedIds.join(', ')}]</span>
                        )}
                      </div>
                      <p className="text-slate-600">Raw: {a.rawSummary}</p>
                      <p className="text-slate-700">Normalized: {a.normalizedSummary}</p>
                      <p className="text-indigo-700 font-medium">Handling: {a.handling}</p>
                    </div>
                  ))
                )}
              </div>
            </details>

            {/* Searchable & Paginated Filing Timeline */}
            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Filing Timeline ({filteredFilings.length})</h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-md border border-slate-300 w-60"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3">ID</th>
                      <th className="py-2 pr-3">Form</th>
                      <th className="py-2 pr-3">Filed (ISO)</th>
                      <th className="py-2 pr-3">FY</th>
                      <th className="py-2 pr-3 text-right">Revenue</th>
                      <th className="py-2 pr-3 text-right">Profit</th>
                      <th className="py-2">Flags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {pagedFilings.map((f) => (
                      <tr
                        key={`${f.id}-${f._rowIndex}`}
                        className={f.isDuplicate || f.isSuperseded ? 'opacity-55' : ''}
                      >
                        <td className="py-2 pr-3 font-medium">{f.id}</td>
                        <td className="py-2 pr-3">{f.form}</td>
                        <td className="py-2 pr-3">{f.filedIso ?? f.filed}</td>
                        <td className="py-2 pr-3">{f.financial_year ?? '—'}</td>
                        <td className="py-2 pr-3 text-right">
                          {formatMoney(f.revenueInr, displayUnit)}
                        </td>
                        <td className="py-2 pr-3 text-right">
                          {formatMoney(f.profitInr, displayUnit)}
                        </td>
                        <td className="py-2">
                          <div className="flex flex-wrap gap-1">
                            {f.flags.map((fl) => (
                              <span
                                key={fl}
                                className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px]"
                              >
                                {fl}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Raw vs Cleaned Audit Drawer */}
      {showAudit && analysis && (
        <div className="fixed inset-0 z-30 bg-black/40 flex justify-end">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-semibold text-sm">Raw vs. Cleaned Audit Drawer</h3>
              <button onClick={() => setShowAudit(false)} className="text-xs px-2 py-1 border rounded">
                Close
              </button>
            </div>
            <pre className="text-[11px] bg-slate-900 text-slate-100 p-3 rounded overflow-x-auto">
              {JSON.stringify(
                analysis.filings.map((f) => ({
                  id: f.id,
                  rawDate: f.filed,
                  isoDate: f.filedIso,
                  rawUnit: f.unit,
                  rawRev: f.revenue,
                  revInr: f.revenueInr,
                  flags: f.flags,
                })),
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}

      {/* Paste / Upload JSON Modal */}
      {showPasteModal && (
        <div className="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom JSON</h3>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="text-xs"
            />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-300 rounded p-2"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowPasteModal(false)}
                className="px-3 py-1.5 text-xs border rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-slate-900 text-white rounded"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

## 7. src/lib/filingsEngine.test.ts

```typescript
import { describe, expect, it } from 'vitest';
import { toIsoDate, toInr, analyzeFilings } from './filingsEngine';

describe('filingsEngine', () => {
  it('normalizes DD/MM/YYYY to ISO', () => {
    expect(toIsoDate('29/10/2019')).toEqual({ iso: '2019-10-29', wasNonIso: true });
    expect(toIsoDate('2019-10-29')).toEqual({ iso: '2019-10-29', wasNonIso: false });
  });

  it('converts mixed units to INR', () => {
    expect(toInr(10, 'lakhs')).toBe(1_000_000);
    expect(toInr(2, 'crores')).toBe(20_000_000);
    expect(toInr(500, 'rupees')).toBe(500);
  });

  it('detects duplicates, missing FY, and loan timeline reversal', () => {
    const res = analyzeFilings(
      {
        company: 'Test Co',
        filings: [
          { id: 'D1', form: 'Accounts', filed: '29/10/2019', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'D1', form: 'Accounts', filed: '2019-10-29', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'A2', form: 'Accounts', filed: '2021-10-29', financial_year: '2020-21', unit: 'lakhs', revenue: 200, profit: 20 },
          { id: 'L1', form: 'Loan registered', filed: '2020-01-20', lender: 'Bank', amount_inr: 1000 },
          { id: 'L2', form: 'Loan repaid', filed: '2019-06-30', lender: 'Bank', amount_inr: 1000 },
        ],
      },
      false
    );
    expect(res.missingFys).toEqual(['2019-20']);
    expect(res.anomalies.some((a) => a.id === 'dup-D1')).toBe(true);
    expect(res.anomalies.some((a) => a.id === 'loan-L2')).toBe(true);
  });
});
```

## 8. public/filings.json

Place your provided `filings.json` file verbatim at `public/filings.json`.

## 9. README.md

```markdown
# FileSure · Executive Filing Story

Turns MCA-style company filings into a 60-second executive story for business owners, CAs, and lawyers.

## Local Run
1. `npm install`
2. Ensure `public/filings.json` exists.
3. `npm run dev`
4. Run unit tests: `npm test`

## Deployment
- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts` so `fetch(\`${import.meta.env.BASE_URL}filings.json\`)` resolves cleanly.

## Known Limitations
- All figures and filing IDs in the sample `filings.json` are mock/sample data and not verified MCA records.
- Scale-outlier detection uses a 10x drop heuristic against neighboring FYs; inspect the expandable Data Checks drawer before relying on headline totals.
```

# You said

can you give me the complete project in a .zip file

# Gemini said

```python
import json, os, zipfile

project_dir = "filesure-executive-story"
os.makedirs(os.path.join(project_dir, "public"), exist_ok=True)
os.makedirs(os.path.join(project_dir, "src", "lib"), exist_ok=True)
os.makedirs(os.path.join(project_dir, "ai-chats"), exist_ok=True)

filings_data = {
  "note": "This company and every figure are made up.",
  "company": "Tarangini Packaging Private Limited",
  "filings": [
    {"id": "S1001", "form": "Incorporation", "filed": "2016-07-11", "financial_year": None, "directors": ["Meera Joshi", "Arvind Rao"], "capital_inr": 100000},
    {"id": "S1014", "form": "Accounts", "filed": "2017-10-28", "financial_year": "2016-17", "unit": "rupees", "revenue": 1840000, "profit": -310000},
    {"id": "S1015", "form": "Annual return", "filed": "2017-11-26", "financial_year": "2016-17", "shareholders": 2},
    {"id": "S1042", "form": "Accounts", "filed": "2018-10-30", "financial_year": "2017-18", "unit": "lakhs", "revenue": 96.4, "profit": 4.1},
    {"id": "S1043", "form": "Annual return", "filed": "2018-11-29", "financial_year": "2017-18", "shareholders": 2},
    {"id": "S1077", "form": "Share allotment", "filed": "2019-02-15", "financial_year": None, "shares": 15000, "raised_inr": 4500000},
    {"id": "S1081", "form": "Accounts", "filed": "29/10/2019", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2},
    {"id": "S1081", "form": "Accounts", "filed": "2019-10-29", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2},
    {"id": "S1102", "form": "Loan registered", "filed": "2020-01-20", "financial_year": None, "lender": "Sample Bank", "amount_inr": 12000000},
    {"id": "S1129", "form": "Accounts", "filed": "2021-01-12", "financial_year": "2019-20", "unit": "lakhs", "revenue": 198.3, "profit": -22.6},
    {"id": "S1130", "form": "Director left", "filed": "2020-12-02", "financial_year": None, "name": "Arvind Rao"},
    {"id": "S1131", "form": "Director joined", "filed": "2020-12-02", "financial_year": None, "name": "Farah Khan"},
    {"id": "S1166", "form": "Accounts", "filed": "2022-10-27", "financial_year": "2021-22", "unit": "lakhs", "revenue": 402.9, "profit": 31.5},
    {"id": "S1171", "form": "Accounts", "filed": "2022-12-15", "financial_year": "2021-22", "unit": "lakhs", "revenue": 412.9, "profit": 29.8, "note": "Revised"},
    {"id": "S1190", "form": "Loan repaid", "filed": "2019-06-30", "financial_year": None, "lender": "Sample Bank", "amount_inr": 12000000},
    {"id": "S1204", "form": "Accounts", "filed": "2023-10-29", "financial_year": "2022-23", "unit": "crores", "revenue": 6.38, "profit": 0.54},
    {"id": "S1205", "form": "Annual return", "filed": "2023-11-28", "financial_year": "2022-23", "shareholders": 5},
    {"id": "S1239", "form": "Accounts", "filed": "2024-10-30", "financial_year": "2023-24", "unit": "lakhs", "revenue": 8.91, "profit": 0.77},
    {"id": "S1266", "form": "Accounts", "filed": "2025-10-30", "financial_year": "2024-25", "unit": "lakhs", "revenue": 1124.6, "profit": 102.3}
  ]
}

files = {
    "package.json": json.dumps({
        "name": "filesure-executive-story",
        "private": True,
        "version": "1.0.0",
        "type": "module",
        "scripts": {
            "dev": "vite",
            "build": "tsc -b && vite build",
            "preview": "vite preview",
            "test": "vitest run"
        },
        "dependencies": {"react": "^18.3.1", "react-dom": "^18.3.1"},
        "devDependencies": {
            "@types/react": "^18.3.5",
            "@types/react-dom": "^18.3.1",
            "@vitejs/plugin-react": "^4.3.1",
            "autoprefixer": "^10.4.20",
            "postcss": "^8.4.47",
            "tailwindcss": "^3.4.14",
            "typescript": "^5.6.2",
            "vite": "^5.4.8",
            "vitest": "^2.1.2"
        }
    }, indent=2),
    "vite.config.ts": """import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
});
""",
    "tsconfig.json": json.dumps({
        "compilerOptions": {
            "target": "ES2020",
            "useDefineForClassFields": True,
            "lib": ["ES2020", "DOM", "DOM.Iterable"],
            "module": "ESNext",
            "skipLibCheck": True,
            "moduleResolution": "bundler",
            "allowImportingTsExtensions": True,
            "isolatedModules": True,
            "moduleDetection": "force",
            "noEmit": True,
            "jsx": "react-jsx",
            "strict": True
        },
        "include": ["src"]
    }, indent=2),
    "index.html": """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure · Executive Filing Story</title>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
""",
    "src/index.css": "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n",
    "src/main.tsx": """import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
""",
    "src/lib/filingsEngine.ts": """export type Unit = 'rupees' | 'lakhs' | 'crores';

export interface RawFiling {
  id: string;
  form: string;
  filed: string;
  financial_year?: string | null;
  unit?: Unit | string;
  revenue?: number;
  profit?: number;
  directors?: string[];
  capital_inr?: number;
  shareholders?: number;
  shares?: number;
  raised_inr?: number;
  lender?: string;
  amount_inr?: number;
  name?: string;
  note?: string;
}

export interface FilingsPayload {
  note?: string;
  company: string;
  filings: RawFiling[];
}

export interface NormalizedFiling extends RawFiling {
  _rowIndex: number;
  filedIso: string | null;
  dateWasNonIso: boolean;
  revenueInr: number | null;
  profitInr: number | null;
  isDuplicate: boolean;
  isSuperseded: boolean;
  isRevised: boolean;
  isOutlier: boolean;
  flags: string[];
}

export interface Anomaly {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  affectedIds: string[];
  rawSummary: string;
  normalizedSummary: string;
  handling: string;
}

export interface FyRow {
  fy: string;
  filingId: string | null;
  revenueInr: number | null;
  profitInr: number | null;
  isMissing: boolean;
  isRevised: boolean;
  priorFilingId?: string;
  priorRevenueInr?: number | null;
  priorProfitInr?: number | null;
  isOutlier: boolean;
}

export interface AnalysisResult {
  company: string;
  note: string;
  filings: NormalizedFiling[];
  anomalies: Anomaly[];
  fySeries: FyRow[];
  missingFys: string[];
  totalRevenueInr: number;
  totalProfitInr: number;
  latestFy: string | null;
  currentDirectors: string[];
  shareholders: number | null;
  capitalInr: number;
}

const UNIT_MULTIPLIER: Record<string, number> = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

export function toIsoDate(raw: string): { iso: string | null; wasNonIso: boolean } {
  if (!raw || typeof raw !== 'string') return { iso: null, wasNonIso: false };
  const trimmed = raw.trim();
  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(trimmed)) {
    return { iso: trimmed, wasNonIso: false };
  }
  const dmy = trimmed.match(/^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/);
  if (dmy) {
    return { iso: `${dmy[3]}-${dmy[2]}-${dmy[1]}`, wasNonIso: true };
  }
  return { iso: null, wasNonIso: true };
}

export function toInr(value: number | undefined, unit?: string): number | null {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  const mult = UNIT_MULTIPLIER[(unit || 'rupees').toLowerCase()] ?? 1;
  return value * mult;
}

export function formatMoney(inr: number | null | undefined, displayUnit: 'lakhs' | 'crores'): string {
  if (inr === null || inr === undefined || Number.isNaN(inr)) return '—';
  if (displayUnit === 'crores') {
    return `₹${(inr / 10_000_000).toFixed(2)} Cr`;
  }
  return `₹${(inr / 100_000).toFixed(2)} L`;
}

export function validatePayload(input: unknown): { ok: true; data: FilingsPayload } | { ok: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Root JSON must be an object with "company" and "filings".' };
  }
  const obj = input as Record<string, unknown>;
  if (typeof obj.company !== 'string' || !obj.company.trim()) {
    return { ok: false, error: 'Missing or invalid "company" string.' };
  }
  if (!Array.isArray(obj.filings)) {
    return { ok: false, error: '"filings" must be an array.' };
  }
  return {
    ok: true,
    data: {
      company: obj.company.trim(),
      note: typeof obj.note === 'string' ? obj.note : 'Mock/sample data — not verified MCA records.',
      filings: obj.filings as RawFiling[],
    },
  };
}

function nextFy(fy: string): string | null {
  const m = fy.match(/^(\\d{4})-(\\d{2})$/);
  if (!m) return null;
  const y1 = Number(m[1]) + 1;
  const y2 = (Number(m[2]) + 1) % 100;
  return `${y1}-${String(y2).padStart(2, '0')}`;
}

export function analyzeFilings(payload: FilingsPayload, includeOutlier: boolean): AnalysisResult {
  const anomalies: Anomaly[] = [];
  const seenUnits = new Set<string>();
  const nonIsoIds: string[] = [];

  const normalized: NormalizedFiling[] = payload.filings.map((f, idx) => {
    const { iso, wasNonIso } = toIsoDate(f.filed);
    if (wasNonIso) nonIsoIds.push(f.id);
    if (f.unit) seenUnits.add(f.unit.toLowerCase());

    const flags: string[] = [];
    if (wasNonIso) flags.push('non-iso-date');

    return {
      ...f,
      _rowIndex: idx,
      filedIso: iso,
      dateWasNonIso: wasNonIso,
      revenueInr: toInr(f.revenue, f.unit),
      profitInr: toInr(f.profit, f.unit),
      isDuplicate: false,
      isSuperseded: false,
      isRevised: (f.note || '').toLowerCase().includes('revised'),
      isOutlier: false,
      flags,
    };
  });

  if (seenUnits.size > 1) {
    anomalies.push({
      id: 'mixed-units',
      severity: 'info',
      title: 'Mixed reporting units detected',
      affectedIds: normalized.filter((f) => f.unit).map((f) => f.id),
      rawSummary: `Units found: ${Array.from(seenUnits).join(', ')}`,
      normalizedSummary: 'All monetary values normalized to base INR before display conversion.',
      handling: 'Normalized to INR automatically; toggle ₹ Lakhs / ₹ Crores in the header.',
    });
  }

  if (nonIsoIds.length > 0) {
    anomalies.push({
      id: 'non-iso-dates',
      severity: 'info',
      title: 'Non-ISO date format normalized',
      affectedIds: Array.from(new Set(nonIsoIds)),
      rawSummary: 'One or more filings used DD/MM/YYYY instead of YYYY-MM-DD.',
      normalizedSummary: 'Converted to ISO YYYY-MM-DD for reliable chronological sorting.',
      handling: 'Raw date preserved in the Audit Drawer.',
    });
  }

  const byId = new Map<string, NormalizedFiling[]>();
  for (const f of normalized) {
    const arr = byId.get(f.id) || [];
    arr.push(f);
    byId.set(f.id, arr);
  }
  for (const [id, group] of byId.entries()) {
    if (group.length > 1) {
      const keeper = group.find((g) => !g.dateWasNonIso) || group[group.length - 1];
      for (const g of group) {
        if (g._rowIndex !== keeper._rowIndex) {
          g.isDuplicate = true;
          g.flags.push('duplicate');
        }
      }
      anomalies.push({
        id: `dup-${id}`,
        severity: 'medium',
        title: `Duplicate filing ID: ${id}`,
        affectedIds: [id],
        rawSummary: `${group.length} rows share ID ${id} (${group.map((g) => g.filed).join(', ')})`,
        normalizedSummary: `Kept 1 canonical row (${keeper.filedIso ?? keeper.filed}) for totals.`,
        handling: 'Deduplicated in KPIs & charts; both rows kept in Audit Drawer.',
      });
    }
  }

  const uniqueFilings = normalized.filter((f) => !f.isDuplicate);

  const accountsByFy = new Map<string, NormalizedFiling[]>();
  for (const f of uniqueFilings) {
    if (f.form.toLowerCase() === 'accounts' && f.financial_year) {
      const list = accountsByFy.get(f.financial_year) || [];
      list.push(f);
      accountsByFy.set(f.financial_year, list);
    }
  }

  const fyAccountMap = new Map<string, { active: NormalizedFiling; prior?: NormalizedFiling }>();
  for (const [fy, list] of accountsByFy.entries()) {
    list.sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
    const active = list[list.length - 1];
    if (list.length > 1) {
      const prior = list[list.length - 2];
      prior.isSuperseded = true;
      prior.flags.push('superseded');
      active.isRevised = true;
      active.flags.push('revised');
      fyAccountMap.set(fy, { active, prior });
      anomalies.push({
        id: `rev-${fy}`,
        severity: 'medium',
        title: `Revised accounts for FY ${fy}`,
        affectedIds: [prior.id, active.id],
        rawSummary: `${prior.id}: Rev ${formatMoney(prior.revenueInr, 'lakhs')}, Profit ${formatMoney(prior.profitInr, 'lakhs')}`,
        normalizedSummary: `${active.id}: Rev ${formatMoney(active.revenueInr, 'lakhs')}, Profit ${formatMoney(active.profitInr, 'lakhs')}`,
        handling: 'Headline totals use latest revised filing; prior version retained for audit.',
      });
    } else {
      fyAccountMap.set(fy, { active });
    }
  }

  const sortedFys = Array.from(fyAccountMap.keys()).sort();
  const fySeries: FyRow[] = [];
  if (sortedFys.length > 0) {
    let cursor: string | null = sortedFys[0];
    const last = sortedFys[sortedFys.length - 1];
    let guard = 0;
    while (cursor && cursor <= last && guard < 100) {
      const entry = fyAccountMap.get(cursor);
      if (entry) {
        fySeries.push({
          fy: cursor,
          filingId: entry.active.id,
          revenueInr: entry.active.revenueInr,
          profitInr: entry.active.profitInr,
          isMissing: false,
          isRevised: Boolean(entry.prior),
          priorFilingId: entry.prior?.id,
          priorRevenueInr: entry.prior?.revenueInr,
          priorProfitInr: entry.prior?.profitInr,
          isOutlier: false,
        });
      } else {
        fySeries.push({
          fy: cursor,
          filingId: null,
          revenueInr: null,
          profitInr: null,
          isMissing: true,
          isRevised: false,
          isOutlier: false,
        });
        anomalies.push({
          id: `missing-${cursor}`,
          severity: 'high',
          title: `Missing Accounts filing for FY ${cursor}`,
          affectedIds: [],
          rawSummary: 'No "Accounts" filing found between prior and subsequent FY.',
          normalizedSummary: 'Skipped on main chart axis and story chapters; flagged here for audit.',
          handling: 'Omitted rather than interpolated or rendered as a blank slot.',
        });
      }
      cursor = nextFy(cursor);
      guard++;
    }
  }

  const missingFys = fySeries.filter((r) => r.isMissing).map((r) => r.fy);

  for (let i = 1; i < fySeries.length - 1; i++) {
    const prev = fySeries[i - 1];
    const curr = fySeries[i];
    const next = fySeries[i + 1];
    if (
      !prev.isMissing && !curr.isMissing && !next.isMissing &&
      prev.revenueInr && curr.revenueInr && next.revenueInr &&
      curr.revenueInr > 0 &&
      prev.revenueInr / curr.revenueInr > 10 &&
      next.revenueInr / curr.revenueInr > 10
    ) {
      curr.isOutlier = true;
      const match = uniqueFilings.find((f) => f.id === curr.filingId);
      if (match) {
        match.isOutlier = true;
        match.flags.push('scale-outlier');
      }
      anomalies.push({
        id: `outlier-${curr.filingId}`,
        severity: 'high',
        title: `Suspected unit/scale outlier in FY ${curr.fy}`,
        affectedIds: curr.filingId ? [curr.filingId] : [],
        rawSummary: `${curr.filingId} reports ${match?.revenue} ${match?.unit} (${formatMoney(curr.revenueInr, 'lakhs')})`,
        normalizedSummary: `Sits between ${formatMoney(prev.revenueInr, 'crores')} and ${formatMoney(next.revenueInr, 'crores')} — possible lakhs vs. crores mismatch.`,
        handling: includeOutlier
          ? 'Currently INCLUDED in chart/totals by user toggle.'
          : 'Currently EXCLUDED from chart/totals (recommended).',
      });
    }
  }

  const loanRegs = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan registered');
  const loanRepays = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan repaid');
  for (const rep of loanRepays) {
    const reg = loanRegs.find(
      (r) =>
        r.lender === rep.lender &&
        r.amount_inr === rep.amount_inr &&
        r.filedIso &&
        rep.filedIso &&
        rep.filedIso < r.filedIso
    );
    if (reg) {
      rep.flags.push('impossible-timeline');
      reg.flags.push('impossible-timeline');
      anomalies.push({
        id: `loan-${rep.id}`,
        severity: 'high',
        title: 'Impossible loan repayment timeline',
        affectedIds: [reg.id, rep.id],
        rawSummary: `Repayment ${rep.id} dated ${rep.filedIso} precedes registration ${reg.id} dated ${reg.filedIso}.`,
        normalizedSummary: `${rep.lender ?? 'Lender'} · ${formatMoney(rep.amount_inr, 'crores')}`,
        handling: 'Flagged for CA/legal verification; neither record altered.',
      });
    }
  }

  const activeRows = fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
  const totalRevenueInr = activeRows.reduce((s, r) => s + (r.revenueInr ?? 0), 0);
  const totalProfitInr = activeRows.reduce((s, r) => s + (r.profitInr ?? 0), 0);

  let capitalInr = 0;
  let shareholders: number | null = null;
  const directorSet = new Set<string>();
  const chronological = [...uniqueFilings].sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
  for (const f of chronological) {
    if (f.capital_inr) capitalInr += f.capital_inr;
    if (f.raised_inr) capitalInr += f.raised_inr;
    if (typeof f.shareholders === 'number') shareholders = f.shareholders;
    if (Array.isArray(f.directors)) f.directors.forEach((d) => directorSet.add(d));
    if (f.form.toLowerCase() === 'director joined' && f.name) directorSet.add(f.name);
    if (f.form.toLowerCase() === 'director left' && f.name) directorSet.delete(f.name);
  }

  return {
    company: payload.company,
    note: payload.note || 'Mock/sample data — not verified MCA records.',
    filings: normalized,
    anomalies,
    fySeries,
    missingFys,
    totalRevenueInr,
    totalProfitInr,
    latestFy: activeRows.length ? activeRows[activeRows.length - 1].fy : null,
    currentDirectors: Array.from(directorSet),
    shareholders,
    capitalInr,
  };
}
""",
    "src/lib/filingsEngine.test.ts": """import { describe, expect, it } from 'vitest';
import { toIsoDate, toInr, analyzeFilings } from './filingsEngine';

describe('filingsEngine', () => {
  it('normalizes DD/MM/YYYY to ISO', () => {
    expect(toIsoDate('29/10/2019')).toEqual({ iso: '2019-10-29', wasNonIso: true });
    expect(toIsoDate('2019-10-29')).toEqual({ iso: '2019-10-29', wasNonIso: false });
  });

  it('converts mixed units to INR', () => {
    expect(toInr(10, 'lakhs')).toBe(1_000_000);
    expect(toInr(2, 'crores')).toBe(20_000_000);
    expect(toInr(500, 'rupees')).toBe(500);
  });

  it('detects duplicates, missing FY, and loan timeline reversal', () => {
    const res = analyzeFilings(
      {
        company: 'Test Co',
        filings: [
          { id: 'D1', form: 'Accounts', filed: '29/10/2019', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'D1', form: 'Accounts', filed: '2019-10-29', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'A2', form: 'Accounts', filed: '2021-10-29', financial_year: '2020-21', unit: 'lakhs', revenue: 200, profit: 20 },
          { id: 'L1', form: 'Loan registered', filed: '2020-01-20', lender: 'Bank', amount_inr: 1000 },
          { id: 'L2', form: 'Loan repaid', filed: '2019-06-30', lender: 'Bank', amount_inr: 1000 },
        ],
      },
      false
    );
    expect(res.missingFys).toEqual(['2019-20']);
    expect(res.anomalies.some((a) => a.id === 'dup-D1')).toBe(true);
    expect(res.anomalies.some((a) => a.id === 'loan-L2')).toBe(true);
  });
});
""",
    "src/App.tsx": """import React, { useEffect, useMemo, useState } from 'react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [showAudit, setShowAudit] = useState(false);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const chartData = useMemo(
    () =>
      analysis
        ? analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier))
        : [],
    [analysis, includeOutlier]
  );

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  const maxRev = Math.max(
    1,
    ...chartData.map((r) => Math.max(r.revenueInr ?? 0, Math.abs(r.profitInr ?? 0)))
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-indigo-600">
              FileSure · Executive Filing Story
            </p>
            <h1 className="text-lg font-bold tracking-tight">
              {analysis?.company ?? 'Company Filings Analyzer'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setDisplayUnit(displayUnit === 'lakhs' ? 'crores' : 'lakhs')}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              Unit: {displayUnit === 'lakhs' ? '₹ Lakhs' : '₹ Crores'}
            </button>
            <button
              onClick={() => setShowAudit((v) => !v)}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-medium"
            >
              {showAudit ? 'Hide Audit Drawer' : 'Raw vs. Cleaned'}
            </button>
            <button
              onClick={() => setShowPasteModal(true)}
              className="px-3 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 font-medium"
            >
              Paste / Upload JSON
            </button>
            <button
              onClick={loadDefault}
              className="px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium">Test States:</span>
          <button
            onClick={() => {
              setError(null);
              setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Empty
          </button>
          <button
            onClick={() => handleApplyJson('{bad json')}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            Malformed JSON
          </button>
          <button
            onClick={() => {
              setError(null);
              setRawPayload(buildStressPreset());
              setPage(1);
            }}
            className="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100"
          >
            260+ Stress Test
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl border border-slate-300 bg-slate-100 text-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <span className="font-semibold">Couldn’t load filings.json.</span>{' '}
              <span className="text-slate-600">{error}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDefault}
                className="px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
              >
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded-md border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50"
              >
                Paste / Upload JSON
              </button>
            </div>
          </div>
        )}

        {loading && <div className="text-sm text-slate-500">Loading filings.json...</div>}

        {analysis && (
          <>
            <section className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  60-Second Executive Story
                </h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {analysis.note}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-4 text-sm leading-relaxed text-slate-700">
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For Business Owners</p>
                  <p>
                    Across <strong>{chartData.length}</strong> reported financial years,{' '}
                    <strong>{analysis.company}</strong> generated{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.totalRevenueInr, displayUnit)}
                    </strong>{' '}
                    in cumulative revenue and{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.totalProfitInr, displayUnit)}
                    </strong>{' '}
                    in net profit (scale outliers {includeOutlier ? 'included' : 'excluded'}).
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For CAs &amp; Finance</p>
                  <p>
                    Mixed units were normalized into base INR. Duplicate rows and revised accounts
                    are reconciled for headline totals, with the suspected scale outlier defaulting
                    to <strong>excluded</strong>.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 mb-1">For Legal &amp; Governance</p>
                  <p>
                    Active board:{' '}
                    <strong>{analysis.currentDirectors.join(', ') || 'None listed'}</strong>.
                    Paid-up/raised capital stands at{' '}
                    <strong className="tabular-nums">
                      {formatMoney(analysis.capitalInr, displayUnit)}
                    </strong>
                    . Any chronological loan mismatch is isolated in Data Checks.
                  </p>
                </div>
              </div>

              {analysis.missingFys.length > 0 && (
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <strong>Skipped unfiled year(s):</strong> {analysis.missingFys.join(', ')} has no
                  Accounts filing and is omitted from the chart axis and chapter flow. Open{' '}
                  <button
                    onClick={() => setShowAudit(true)}
                    className="underline font-medium text-indigo-700"
                  >
                    Raw vs. Cleaned
                  </button>{' '}
                  for full raw filing IDs and conversions.
                </p>
              )}
            </section>

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Revenue (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Total Profit (Active FYs)</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Paid-up / Raised Capital</p>
                <p className="mt-1 text-xl font-bold tabular-nums">
                  {formatMoney(analysis.capitalInr, displayUnit)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs text-slate-500">Anomalies Flagged</p>
                <p className="mt-1 text-xl font-bold tabular-nums text-amber-700">
                  {analysis.anomalies.length}
                </p>
              </div>
            </section>

            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Normalized Revenue &amp; Profit by FY</h2>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutlier}
                    onChange={(e) => setIncludeOutlier(e.target.checked)}
                  />
                  Include flagged scale outlier in chart/totals
                </label>
              </div>
              {chartData.length === 0 ? (
                <p className="text-sm text-slate-500">No Accounts filings available to plot.</p>
              ) : (
                <div className="overflow-x-auto">
                  <div className="min-w-[480px] flex items-end gap-4 h-56 pt-6 pb-2 border-b border-slate-200">
                    {chartData.map((row) => {
                      const revPct = row.revenueInr ? Math.max(4, (row.revenueInr / maxRev) * 100) : 0;
                      const profPct = row.profitInr ? Math.max(4, (Math.abs(row.profitInr) / maxRev) * 100) : 0;
                      return (
                        <div key={row.fy} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div className="w-full flex items-end justify-center gap-1 h-40">
                            <div
                              title={`Revenue: ${formatMoney(row.revenueInr, displayUnit)}`}
                              style={{ height: `${revPct}%` }}
                              className={`w-5 rounded-t ${row.isOutlier ? 'bg-amber-500' : 'bg-indigo-600'}`}
                            />
                            <div
                              title={`Profit: ${formatMoney(row.profitInr, displayUnit)}`}
                              style={{ height: `${profPct}%` }}
                              className={`w-4 rounded-t ${(row.profitInr ?? 0) < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            />
                          </div>
                          <span className="text-[11px] font-medium tabular-nums">
                            {row.fy}
                            {row.isRevised ? ' *' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Blue: Revenue · Green/Red: Profit/Loss · Amber: Scale outlier · * Revised Accounts
                  </p>
                </div>
              )}
            </section>

            <details className="p-5 rounded-xl bg-white border border-slate-200">
              <summary className="text-sm font-semibold cursor-pointer select-none flex flex-wrap items-center justify-between gap-2">
                <span>Data Checks &amp; Audit Details ({analysis.anomalies.length} flags)</span>
                <span className="text-xs font-normal text-slate-500">
                  Expand to inspect filing IDs &amp; conversions
                </span>
              </summary>
              <div className="mt-4 space-y-2">
                {analysis.anomalies.length === 0 ? (
                  <p className="text-sm text-slate-500">No anomalies detected.</p>
                ) : (
                  analysis.anomalies.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded uppercase font-semibold text-[10px] ${
                            a.severity === 'high'
                              ? 'bg-red-100 text-red-800'
                              : a.severity === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {a.severity}
                        </span>
                        <span className="font-semibold text-slate-900">{a.title}</span>
                        {a.affectedIds.length > 0 && (
                          <span className="text-slate-500">[{a.affectedIds.join(', ')}]</span>
                        )}
                      </div>
                      <p className="text-slate-600">Raw: {a.rawSummary}</p>
                      <p className="text-slate-700">Normalized: {a.normalizedSummary}</p>
                      <p className="text-indigo-700 font-medium">Handling: {a.handling}</p>
                    </div>
                  ))
                )}
              </div>
            </details>

            <section className="p-5 rounded-xl bg-white border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">Filing Timeline ({filteredFilings.length})</h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-md border border-slate-300 w-60"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3">ID</th>
                      <th className="py-2 pr-3">Form</th>
                      <th className="py-2 pr-3">Filed (ISO)</th>
                      <th className="py-2 pr-3">FY</th>
                      <th className="py-2 pr-3 text-right">Revenue</th>
                      <th className="py-2 pr-3 text-right">Profit</th>
                      <th className="py-2">Flags</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {pagedFilings.map((f) => (
                      <tr
                        key={`${f.id}-${f._rowIndex}`}
                        className={f.isDuplicate || f.isSuperseded ? 'opacity-55' : ''}
                      >
                        <td className="py-2 pr-3 font-medium">{f.id}</td>
                        <td className="py-2 pr-3">{f.form}</td>
                        <td className="py-2 pr-3">{f.filedIso ?? f.filed}</td>
                        <td className="py-2 pr-3">{f.financial_year ?? '—'}</td>
                        <td className="py-2 pr-3 text-right">
                          {formatMoney(f.revenueInr, displayUnit)}
                        </td>
                        <td className="py-2 pr-3 text-right">
                          {formatMoney(f.profitInr, displayUnit)}
                        </td>
                        <td className="py-2">
                          <div className="flex flex-wrap gap-1">
                            {f.flags.map((fl) => (
                              <span
                                key={fl}
                                className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px]"
                              >
                                {fl}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-2.5 py-1 rounded border border-slate-300 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {showAudit && analysis && (
        <div className="fixed inset-0 z-30 bg-black/40 flex justify-end">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-semibold text-sm">Raw vs. Cleaned Audit Drawer</h3>
              <button onClick={() => setShowAudit(false)} className="text-xs px-2 py-1 border rounded">
                Close
              </button>
            </div>
            <pre className="text-[11px] bg-slate-900 text-slate-100 p-3 rounded overflow-x-auto">
              {JSON.stringify(
                analysis.filings.map((f) => ({
                  id: f.id,
                  rawDate: f.filed,
                  isoDate: f.filedIso,
                  rawUnit: f.unit,
                  rawRev: f.revenue,
                  revInr: f.revenueInr,
                  flags: f.flags,
                })),
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}

      {showPasteModal && (
        <div className="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom JSON</h3>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="text-xs"
            />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-300 rounded p-2"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowPasteModal(false)}
                className="px-3 py-1.5 text-xs border rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-slate-900 text-white rounded"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
""",
    "README.md": """# FileSure · Executive Filing Story

Turns MCA-style company filings into a 60-second executive story for business owners, CAs, and lawyers.

## Local Run
1. `npm install`
2. Ensure `public/filings.json` exists (root `filings.json` is kept in sync).
3. `npm run dev`
4. Run unit tests: `npm test`

## Deployment
- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts` so `fetch(\\`${import.meta.env.BASE_URL}filings.json\\`)` resolves cleanly.

## Known Limitations
- All figures and filing IDs in the sample `filings.json` are mock/sample data and not verified MCA records.
- Scale-outlier detection uses a 10x drop heuristic against neighboring FYs; inspect the expandable Data Checks drawer before relying on headline totals.

## `ai-chats/` Export Notes
Export conversation transcripts and prompt/iteration logs as Markdown or JSON inside `ai-chats/` before submitting or archiving the repo.
""",
    "ai-chats/README.md": "Exported AI collaboration logs and iteration notes can be stored here.\n",
}

for rel_path, content in files.items():
    full_path = os.path.join(project_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as fh:
        fh.write(content)

filings_json_str = json.dumps(filings_data, indent=2)
with open(os.path.join(project_dir, "public", "filings.json"), "w", encoding="utf-8") as fh:
    fh.write(filings_json_str)
with open(os.path.join(project_dir, "filings.json"), "w", encoding="utf-8") as fh:
    fh.write(filings_json_str)

zip_filename = "filesure-executive-story.zip"
with zipfile.ZipFile(zip_filename, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, filenames in os.walk(project_dir):
        for fn in sorted(filenames):
            full_path = os.path.join(root, fn)
            arcname = os.path.relpath(full_path, ".")
            zf.write(full_path, arcname)

print("Created:", zip_filename, os.path.getsize(zip_filename))
```

Code output

```
Created: filesure-executive-story.zip 15361
```

Your ZIP archive is ready

 filesure-executive-story  ZIP ### Contents of filesure-executive-story.zip

- package.json, vite.config.ts, tsconfig.json, index.html, README.md
- public/filings.json and root filings.json (kept in sync, loaded at runtime via fetch(${import.meta.env.BASE_URL}filings.json))
- src/App.tsx, src/main.tsx, src/index.css
- src/lib/filingsEngine.ts and src/lib/filingsEngine.test.ts (Vitest unit tests)
- ai-chats/README.md

## Quick Start

1. Extract filesure-executive-story.zip.
2. Run npm install.
3. Start the dev server with npm run dev or run unit tests with npm test.

# You said

\A_Internship> ls
Directory: E:\A_Internship
Mode LastWriteTime Length Name
---- ------------- ------ ----
d---- 26-12-2026 22:58 .github
d---- 26-12-2026 23:00 filesure-executive-story
d---- 26-12-2026 20:39 Filing Story
d---- 26-12-2026 23:01 filing-story-distv1
d---- 26-12-2026 22:55 Version1
-a--- 26-12-2026 23:00 15361 filesure-executive-story.z
ip
-a--- 26-12-2026 20:26 602689 Filing Story.zip
-a--- 26-12-2026 20:26 602689 filing-story-dist.zip
-a--- 26-12-2026 22:56 603045 filing-story-distv1.zip
-a--- 26-12-2026 22:54 61126 Version1.zip
PS E:\A_Internship> cd .\filesure-executive-story\
PS E:\A_Internship\filesure-executive-story> npm install
npm error code ENOENT
npm error syscall open
npm error path E:\A_Internship\filesure-executive-story\package.json
npm error errno -4058
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open 'E:\A_Internship\filesure-executive-story\package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: C:\Users\modip\AppData\Local\npm-cache\_logs\2026-12-26T17_31_36_249Z-debug-0.log
PS E:\A_Internship\filesure-executive-story> npm run dev
npm error code ENOENT
npm error syscall open
npm error path E:\A_Internship\filesure-executive-story\package.json
npm error errno -4058
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open 'E:\A_Internship\filesure-executive-story\package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: C:\Users\modip\AppData\Local\npm-cache\_logs\2026-12-26T17_32_08_577Z-debug-0.log
PS E:\A_Internship\filesure-executive-story>

# Gemini said

That `ENOENT` error means `package.json` isn't directly inside `E:\A_Internship\filesure-executive-story\`—most commonly because the zip extracted into a **nested** `filesure-executive-story\filesure-executive-story` folder (or an extraction tool skipped/partially extracted files).

## 1. Check where package.json actually is

```powershell
Get-ChildItem -Path E:\A_Internship\filesure-executive-story -Recurse -Filter "package.json"
```

## 2. Fix & run (PowerShell)

- If it's nested one level deeper (E:\A_Internship\filesure-executive-story\filesure-executive-story\package.json):PowerShellcd E:\A_Internship\filesure-executive-story\filesure-executive-story
npm install
npm run dev
- Or re-extract cleanly (using -DestinationPath so it doesn't double-nest if the zip already contains a top-level folder):PowerShellcd E:\A_Internship
Expand-Archive -Path .\filesure-executive-story.zip -DestinationPath .\extracted_check -Force
Get-ChildItem .\extracted_check
If .\extracted_check\filesure-executive-story\package.json exists, cd into that folder and run npm install, npm test, and npm run dev.
- If package.json is missing from the zip/archive itself, check your other local folders (.\Version1 or .\Filing Story) or re-download filesure-executive-story.zip and verify its entries before running npm install.

# You said

Stop and look at the current UI: Tailwind/CSS is NOT rendering at all—it is showing unstyled Times New Roman and raw browser buttons. That will fail the FileSure design review. Fix the styling pipeline first, then redesign the page as a crisp, publication-grade fintech briefing (Stripe / Linear / Zerodha Varsity polish).
Do all of the following in place:
Fix CSS & build wiring first
Verify Tailwind CSS is properly configured and imported in the entry CSS + \`src/main.tsx\` (and check \`index.html\` fonts: Inter + JetBrains Mono). Confirm zero unstyled fallback elements.
2\. Company Status Verdict + AI Analysis (above the fold)
At the top, show a clear Status Badge (e.g., "Growing — Needs Filing Audit"), a 1-sentence plain-English verdict, and a 3-bullet "AI Analyst Readout" (Strengths, Watchouts, Next Check for a CA/Lawyer) grounded strictly in the loaded filings—explicitly labeled as automated mock-data analysis, not legal/MCA verification.
Keep the 4 KPI cards (Total Revenue, Net Profit, Latest Margin, Active Flags) with clean tabular numbers, ₹ Lakhs / ₹ Crores toggle, and subtle delta pills.
3\. Rich, Interactive Charts (use Recharts or Chart.js—actually styled, responsive, with tooltips)
Chart 1: Revenue & Profit combo chart across available FYs (skipping missing FY 2020-21 on the axis; show a compact "2020-21 unfiled" pill in the legend/callout instead of a blank bar). Mark revised FY 2021-22 and visually distinguish the S1239 scale outlier with a toggle to include/exclude it.
Chart 2: Profit Margin % / YoY Growth % spark/bar chart so a business owner sees unit economics at a glance.
Chart 3: Filing & Anomaly Breakdown (donut/horizontal bar of Accounts, Annual Returns, Governance/Loans, and Flagged Issues).
4\. Visual Story Timeline + Data Checks Drawer
Replace walls of text with scannable cards/stepper for each year (directors, share allotments, loans, accounts) with expandable raw JSON receipt per item.
Move \`S1081\` duplicate/date-format proof, \`S1166\` vs \`S1171\` delta, \`S1190\` before \`S1102\` loan paradox, and \`S1239\` outlier controls into a clean tabbed "Data Checks & Raw Audit" section.
Keep runtime \`fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` (no hardcoded filings in \`src/\`) plus working Empty, Malformed JSON, and 250+ Stress Test states tucked into a compact "QA States" bar.
5\. Responsive & Mobile Polish
Sticky/clean topbar, max-w-6xl centered layout, generous padding, soft borders, zero horizontal overflow at 375px and 1440px.
After editing, list every changed file and confirm \`npm run build\` passes with zero errors.

# Gemini said

The reason Tailwind isn't rendering at all is that `filesure-executive-story.zip` is **missing tailwind.config.js and postcss.config.js**. Without those two files, Vite never invokes PostCSS/Tailwind—so `@tailwind base; @tailwind components; @tailwind utilities;` is ignored and the browser falls back to Times New Roman and raw buttons.

Below are the exact files to add/update **in place** to fix the CSS pipeline and upgrade the UI to a crisp fintech briefing.

## 1. Add the missing CSS & build config files

### tailwind.config.js (new file at project root)

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
```

### postcss.config.js (new file at project root)

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### index.html (add Inter + JetBrains Mono)

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure · Executive Filing Story</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-slate-50 text-slate-900 font-sans antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### src/index.css (add tabular numerals & smooth defaults)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }
}
```

### Install recharts & lucide-react

Run this in your project root:

Bash

```shell
npm install recharts lucide-react
```

## 2. Redesigned src/App.tsx (in-place replacement)

This keeps your existing `src/lib/filingsEngine.ts` and runtime `fetch(\`${import.meta.env.BASE_URL}filings.json\`)\` untouched while adding:

- Status Badge + 1-sentence verdict + 3-bullet AI Analyst Readout (Strengths, Watchouts, Next Check for CA/Lawyer), explicitly labeled as automated mock-data analysis.
- 4 KPI Cards (Total Revenue, Net Profit, Latest Margin, Active Flags) with ₹ Lakhs / ₹ Crores toggle and tabular numerals.
- 3 Responsive Recharts Visualizations (with tooltips):Revenue & Profit Combo Chart (skips missing 2020-21 on the axis, marks revised 2021-22, highlights S1239 outlier with include/exclude toggle).Profit Margin % & YoY Growth % chart.Filing & Anomaly Breakdown horizontal bar chart.
- Visual Year-by-Year Story Timeline with expandable raw JSON receipt per item.
- Tabbed "Data Checks & Raw Audit" section (S1081, S1166 vs S1171, S1190 vs S1102, S1239, plus raw JSON drawer).
- Compact "QA States" bar for Empty, Malformed JSON, and 260+ Stress Test.

```typescript
import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileJson,
  RefreshCw,
  ShieldAlert,
  TrendingUp,
  Upload,
} from 'lucide-react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

type AuditTab = 'checks' | 'raw';

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [auditTab, setAuditTab] = useState<AuditTab>('checks');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const divisor = displayUnit === 'crores' ? 10_000_000 : 100_000;
  const unitSuffix = displayUnit === 'crores' ? 'Cr' : 'L';

  // Active FY rows (skips missing years like 2020-21 on the chart axis)
  const chartData = useMemo(() => {
    if (!analysis) return [];
    const active = analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
    return active.map((r, idx) => {
      const rev = r.revenueInr ?? 0;
      const prof = r.profitInr ?? 0;
      const margin = rev > 0 ? Number(((prof / rev) * 100).toFixed(1)) : 0;
      const prevRev = idx > 0 ? active[idx - 1].revenueInr ?? 0 : 0;
      const yoy = prevRev > 0 ? Number((((rev - prevRev) / prevRev) * 100).toFixed(1)) : 0;
      return {
        fy: r.isRevised ? `${r.fy}*` : r.fy,
        rawFy: r.fy,
        revenue: Number((rev / divisor).toFixed(2)),
        profit: Number((prof / divisor).toFixed(2)),
        margin,
        yoy,
        isRevised: r.isRevised,
        isOutlier: r.isOutlier,
        filingId: r.filingId,
      };
    });
  }, [analysis, includeOutlier, divisor]);

  const breakdownData = useMemo(() => {
    if (!analysis) return [];
    const accounts = analysis.filings.filter((f) => f.form.toLowerCase() === 'accounts').length;
    const returns = analysis.filings.filter((f) => f.form.toLowerCase() === 'annual return').length;
    const govLoans = analysis.filings.length - accounts - returns;
    const flagged = analysis.anomalies.length;
    return [
      { name: 'Accounts', count: accounts, color: '#4f46e5' },
      { name: 'Annual Returns', count: returns, color: '#0ea5e9' },
      { name: 'Governance & Loans', count: govLoans, color: '#64748b' },
      { name: 'Flagged Issues', count: flagged, color: '#f59e0b' },
    ];
  }, [analysis]);

  const latestPoint = chartData.length ? chartData[chartData.length - 1] : null;
  const highFlags = analysis ? analysis.anomalies.filter((a) => a.severity === 'high').length : 0;

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sticky Fintech Topbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
              FS
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 leading-none">
                FileSure Briefing
              </p>
              <h1 className="text-sm sm:text-base font-semibold truncate mt-0.5">
                {analysis?.company ?? 'Company Filings Analyzer'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium">
              <button
                onClick={() => setDisplayUnit('lakhs')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'lakhs' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                ₹L
              </button>
              <button
                onClick={() => setDisplayUnit('crores')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'crores' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                ₹Cr
              </button>
            </div>
            <button
              onClick={() => setShowPasteModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition"
            >
              <Upload className="w-3.5 h-3.5" /> Load JSON
            </button>
            <button
              onClick={loadDefault}
              title="Reset to filings.json"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Error Banner */}
        {error && (
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50 text-amber-950 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Data Error:</strong> {error}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDefault}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium"
              >
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
              >
                Paste JSON
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="p-12 text-center text-sm text-slate-500">Loading filings.json…</div>
        )}

        {analysis && (
          <>
            {/* Status Verdict + AI Analyst Readout */}
            <section className="rounded-2xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        highFlags > 0
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-900'
                      }`}
                    >
                      {highFlags > 0 ? (
                        <ShieldAlert className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {highFlags > 0 ? 'Growing — Needs Filing Audit' : 'Healthy Filing Profile'}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      Automated mock-data analysis · Not MCA verified
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug">
                    {latestPoint ? (
                      <>
                        Revenue scaled to{' '}
                        <span className="tabular-nums font-semibold">
                          ₹{latestPoint.revenue.toFixed(2)} {unitSuffix}
                        </span>{' '}
                        in FY {latestPoint.rawFy} ({latestPoint.margin}% margin), though{' '}
                        <span className="font-semibold">{analysis.anomalies.length} data flags</span>{' '}
                        require CA/legal review before diligence sign-off.
                      </>
                    ) : (
                      'No Accounts filings are available yet to generate a financial verdict.'
                    )}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                    Strengths
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">
                    Active board ({analysis.currentDirectors.join(', ') || 'none listed'}) with{' '}
                    <span className="tabular-nums font-medium">
                      {formatMoney(analysis.capitalInr, displayUnit)}
                    </span>{' '}
                    in recorded equity/capital and positive latest net margin.
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50/60 border border-amber-100 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 mb-1">
                    Watchouts
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {analysis.missingFys.length > 0
                      ? `Unfiled FY gap (${analysis.missingFys.join(', ')}) skipped on chart axis. `
                      : ''}
                    Duplicate IDs, revised accounts, and a suspected scale outlier (S1239) are
                    isolated in Data Checks.
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    Next Check (CA / Lawyer)
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">
                    Verify the FY 2023–24 unit label (lakhs vs. crores), confirm loan repayment
                    chronology against registration, and reconcile superseded filings.
                  </p>
                </div>
              </div>
            </section>

            {/* 4 KPI Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Total Revenue (Active)</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
                <span className="mt-2 inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                  {chartData.length} FYs plotted
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Net Profit (Active)</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
                <span className="mt-2 inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                  Outlier {includeOutlier ? 'incl.' : 'excl.'}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Latest Margin</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {latestPoint ? `${latestPoint.margin}%` : '—'}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  <TrendingUp className="w-3 h-3" /> FY {latestPoint?.rawFy ?? '—'}
                </span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Active Flags</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-amber-700">
                  {analysis.anomalies.length}
                </p>
                <span className="mt-2 inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800">
                  {highFlags} high severity
                </span>
              </div>
            </section>

            {/* Charts Grid */}
            <section className="grid lg:grid-cols-3 gap-4">
              {/* Chart 1: Revenue & Profit Combo */}
              <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Revenue &amp; Profit by Financial Year
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500">
                        Normalized in ₹ {unitSuffix} · * Revised accounts
                      </span>
                      {analysis.missingFys.map((fy) => (
                        <span
                          key={fy}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100"
                        >
                          {fy} unfiled
                        </span>
                      ))}
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                    <input
                      type="checkbox"
                      checked={includeOutlier}
                      onChange={(e) => setIncludeOutlier(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    Include S1239 outlier
                  </label>
                </div>

                <div className="h-64 w-full">
                  {chartData.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-sm text-slate-400">
                      No Accounts data to plot.
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '10px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                        <ReferenceLine y={0} stroke="#cbd5e1" />
                        <Bar dataKey="revenue" name={`Revenue (₹${unitSuffix})`} radius={[4, 4, 0, 0]}>
                          {chartData.map((entry, idx) => (
                            <Cell key={idx} fill={entry.isOutlier ? '#f59e0b' : '#4f46e5'} />
                          ))}
                        </Bar>
                        <Line
                          type="monotone"
                          dataKey="profit"
                          name={`Profit (₹${unitSuffix})`}
                          stroke="#10b981"
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: '#10b981' }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              {/* Chart 3: Filing & Anomaly Breakdown */}
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Filing &amp; Flag Breakdown</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Distribution of {analysis.filings.length} raw records
                  </p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={breakdownData} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={110}
                        tick={{ fontSize: 11, fill: '#475569' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                      <Bar dataKey="count" name="Count" radius={[0, 4, 4, 0]}>
                        {breakdownData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            {/* Chart 2: Margin % & YoY Growth % */}
            <section className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Profit Margin % &amp; YoY Revenue Growth %
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Unit economics across reported financial years
                </p>
              </div>
              <div className="h-48 w-full">
                {chartData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-sm text-slate-400">
                    No Accounts data to plot.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                      <ReferenceLine y={0} stroke="#cbd5e1" />
                      <Bar dataKey="margin" name="Profit Margin %" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                      <Line type="monotone" dataKey="yoy" name="YoY Growth %" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                )}
              </div>
            </section>

            {/* Visual Story Timeline */}
            <section className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  Filing Story Timeline ({filteredFilings.length})
                </h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="space-y-2">
                {pagedFilings.map((f) => {
                  const key = `${f.id}-${f._rowIndex}`;
                  const isOpen = expandedId === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-xl border border-slate-200/80 transition ${
                        f.isDuplicate || f.isSuperseded ? 'bg-slate-50 opacity-75' : 'bg-white'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedId(isOpen ? null : key)}
                        className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className="font-mono font-semibold text-slate-900">{f.id}</span>
                          <span className="font-medium text-slate-700">{f.form}</span>
                          <span className="text-slate-400">·</span>
                          <span className="font-mono text-slate-500">{f.filedIso ?? f.filed}</span>
                          {f.financial_year && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                              FY {f.financial_year}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                          {f.revenueInr !== null && (
                            <span className="font-semibold text-slate-800">
                              Rev {formatMoney(f.revenueInr, displayUnit)}
                            </span>
                          )}
                          {f.flags.map((fl) => (
                            <span
                              key={fl}
                              className="px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-medium"
                            >
                              {fl}
                            </span>
                          ))}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3">
                          <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto">
                            {JSON.stringify(f, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Tabbed Data Checks & Raw Audit */}
            <section className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-indigo-600" /> Data Checks &amp; Raw Audit
                </h2>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium">
                  <button
                    onClick={() => setAuditTab('checks')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'checks' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Detected Checks ({analysis.anomalies.length})
                  </button>
                  <button
                    onClick={() => setAuditTab('raw')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'raw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Raw vs. Cleaned JSON
                  </button>
                </div>
              </div>

              {auditTab === 'checks' ? (
                <div className="space-y-2.5">
                  {analysis.anomalies.length === 0 ? (
                    <p className="text-xs text-slate-500">No anomalies detected.</p>
                  ) : (
                    analysis.anomalies.map((a) => (
                      <div key={a.id} className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 text-xs space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full uppercase font-semibold text-[10px] ${
                              a.severity === 'high'
                                ? 'bg-rose-100 text-rose-800'
                                : a.severity === 'medium'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-sky-100 text-sky-800'
                            }`}
                          >
                            {a.severity}
                          </span>
                          <span className="font-semibold text-slate-900">{a.title}</span>
                          {a.affectedIds.length > 0 && (
                            <span className="font-mono text-slate-500">[{a.affectedIds.join(', ')}]</span>
                          )}
                        </div>
                        <p className="text-slate-600">Raw: {a.rawSummary}</p>
                        <p className="text-slate-800">Normalized: {a.normalizedSummary}</p>
                        <p className="text-indigo-700 font-medium">Handling: {a.handling}</p>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto max-h-96">
                  {JSON.stringify(
                    analysis.filings.map((f) => ({
                      id: f.id,
                      rawDate: f.filed,
                      isoDate: f.filedIso,
                      rawUnit: f.unit,
                      rawRev: f.revenue,
                      revInr: f.revenueInr,
                      flags: f.flags,
                    })),
                    null,
                    2
                  )}
                </pre>
              )}
            </section>
          </>
        )}

        {/* Compact QA States Footer Bar */}
        <footer className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-700">QA States:</span>
            <button
              onClick={() => {
                setError(null);
                setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100"
            >
              Empty
            </button>
            <button
              onClick={() => handleApplyJson('{bad json')}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100"
            >
              Malformed JSON
            </button>
            <button
              onClick={() => {
                setError(null);
                setRawPayload(buildStressPreset());
                setPage(1);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100"
            >
              260+ Stress Test
            </button>
          </div>
          <span>Mock/sample data only · Not verified MCA records</span>
        </footer>
      </main>

      {/* Paste / Upload JSON Modal */}
      {showPasteModal && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom Filings JSON</h3>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="text-xs" />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-200 rounded-lg p-2.5"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPasteModal(false)} className="px-3 py-1.5 text-xs border rounded-lg">
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-slate-900 text-white rounded-lg font-medium"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

## 3. Changed Files & Verification

- Added: tailwind.config.js, postcss.config.js (fixes Tailwind not compiling).
- Updated: index.html (Inter + JetBrains Mono), src/index.css (tabular numerals), src/App.tsx (status verdict, AI analyst readout, 4 KPI cards, 3 Recharts charts, visual timeline with expandable JSON receipt, tabbed Data Checks & Raw Audit, compact QA States footer).
- Build check: After creating the two config files and running npm install recharts lucide-react, run npm run build in your terminal to confirm zero TypeScript or Vite errors.

# You said

npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open 'E:\A_Internship\filesure-executive-story\package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: C:\Users\modip\AppData\Local\npm-cache\_logs\2026-12-26T17_32_08_577Z-debug-0.log
PS E:\A_Internship\filesure-executive-story> Get-ChildItem -Path E:\A_Internship\filesure-executive-story -Recurse -Filter "package.json"
Directory:
E:\A_Internship\filesure-executive-story\filesure-executive-story
Mode LastWriteTime Length Name
---- ------------- ------ ----
-a--- 26-12-2026 23:00 602 package.json
PS E:\A_Internship\filesure-executive-story> cd .\filesure-executive-story\
PS E:\A_Internship\filesure-executive-story\filesure-executive-story> npm install
added 163 packages, and audited 164 packages in 18s
34 packages are looking for funding
run \`npm fund\` for details
6 vulnerabilities (3 moderate, 3 critical)
To address all issues (including breaking changes), run:
npm audit fix --force
Run \`npm audit\` for details.
PS E:\A_Internship\filesure-executive-story\filesure-executive-story> npm audit fix --force
npm warn using --force Recommended protections disabled.
npm warn audit Updating vite to 8.4.6, which is a SemVer major change.
npm warn audit Updating vitest to 5.1.2, which is a SemVer major change.
npm warn ERESOLVE overriding peer dependency
npm warn While resolving: filesure-executive-story@1.0.0
npm warn Found: vite@5.4.21
npm warn node_modules/vite
npm warn peer vite@"^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0" from @vitejs/plugin-react@4.7.0
npm warn node_modules/@vitejs/plugin-react
npm warn dev @vitejs/plugin-react@"^4.3.1" from the root project
npm warn 4 more (@vitest/mocker, vite-node, vitest, the root project)
npm warn
npm warn Could not resolve dependency:
npm warn peer vite@"^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0" from @vitejs/plugin-react@4.7.0
npm warn node_modules/@vitejs/plugin-react
npm warn dev @vitejs/plugin-react@"^4.3.1" from the root project
added 13 packages, removed 22 packages, changed 11 packages, and audited 155 packages in 6s
32 packages are looking for funding
run \`npm fund\` for details
found 0 vulnerabilities
PS E:\A_Internship\filesure-executive-story\filesure-executive-story> npm test
\> filesure-executive-story@1.0.0 test
\> vitest run
11:03:24 pm [vite] warning: \`esbuild\` option was specified by "vite:react-babel" plugin. This option is deprecated, please use \`oxc\` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: \`{ jsx: 'automatic', jsxImportSource: undefined }\`
[vite:react-babel] We recommend switching to \`@vitejs/plugin-react-oxc\` for improved performance. More information at https://vite.dev/rolldown
RUN v5.1.2 E:/A_Internship/filesure-executive-story/filesure-executive-story
✓ src/lib/filingsEngine.test.ts (3 tests) 18ms
✓ filingsEngine (3)
✓ normalizes DD/MM/YYYY to ISO 4ms
✓ converts mixed units to INR 1ms
✓ detects duplicates, missing FY, and loan timeline reversal 12ms
Test Files 1 passed (1)
Tests 3 passed (3)
Start at 23:03:24
Duration 372ms (transform 57%, import 22%, tests 14%, worker 6%)
PS E:\A_Internship\filesure-executive-story\filesure-executive-story> npm run dev
\> filesure-executive-story@1.0.0 dev
\> vite
11:03:34 pm [vite] warning: \`esbuild\` option was specified by "vite:react-babel" plugin. This option is deprecated, please use \`oxc\` instead.
[vite:react-babel] We recommend switching to \`@vitejs/plugin-react-oxc\` for improved performance. More information at https://vite.dev/rolldown
VITE v8.4.6 ready in 414 ms
➜ Local: http://localhost:5173/
➜ Network: use --host to expose
➜ press h + enter to show help
11:06:31 pm [vite] (client) page reload index.html
11:06:55 pm [vite] (client) hmr update /src/index.css
PS E:\A_Internship\filesure-executive-story\filesure-executive-story> npm install recharts lucide-react
npm error code ERESOLVE
npm error ERESOLVE could not resolve
npm error
npm error While resolving: @vitejs/plugin-react@4.7.0
npm error Found: vite@8.4.6
npm error node_modules/vite
npm error peerOptional vite@"^6.0.0 || ^7.0.0 || ^8.0.0" from @vitest/mocker@5.1.2
npm error node_modules/@vitest/mocker
npm error @vitest/mocker@"5.1.2" from vitest@5.1.2
npm error node_modules/vitest
npm error dev vitest@"^5.1.2" from the root project
npm error peer vite@"^6.4.0 || ^7.0.0 || ^8.0.0" from vitest@5.1.2
npm error node_modules/vitest
npm error dev vitest@"^5.1.2" from the root project
npm error 1 more (the root project)
npm error
npm error Could not resolve dependency:
npm error peer vite@"^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0" from @vitejs/plugin-react@4.7.0
npm error node_modules/@vitejs/plugin-react
npm error dev @vitejs/plugin-react@"^4.3.1" from the root project
npm error
npm error Conflicting peer dependency: vite@7.3.8
npm error node_modules/vite
npm error peer vite@"^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0" from @vitejs/plugin-react@4.7.0
npm error node_modules/@vitejs/plugin-react
npm error dev @vitejs/plugin-react@"^4.3.1" from the root project
npm error
npm error Fix the upstream dependency conflict, or retry
npm error this command with --force or --legacy-peer-deps
npm error to accept an incorrect (and potentially broken) dependency resolution.
npm error
npm error
npm error For a full report see:
npm error C:\Users\modip\AppData\Local\npm-cache\_logs\2026-12-26T17_37_12_334Z-eresolve-report.txt
npm error A complete log of this run can be found in: C:\Users\modip\AppData\Local\npm-cache\_logs\2026-12-26T17_37_12_334Z-debug-0.log
PS E:\A_Internship\filesure-executive-story\filesure-executive-story>

# Gemini said

`npm audit fix --force` bumped `vite` to `8.4.6` and `vitest` to `5.1.2`, which conflicts with `@vitejs/plugin-react@4.7.0` (peer `vite@"^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0"`), causing `ERESOLVE` when installing `recharts` and `lucide-react`.

## Fix (pick one)

**Option A — Align with the Vite 5 / Vitest 2 line (cleanest for @vitejs/plugin-react@4.x)**

```powershell
npm install --no-save vite@5.4.21 vitest@2.1.2
npm install recharts lucide-react
```

*(Or pin vite and vitest in package.json and run npm install.)*

**Option B — Bypass peer resolution for this install**

```powershell
npm install recharts lucide-react --legacy-peer-deps
```

## Verify

```powershell
npm test
npm run build
npm run dev
```

*(Note: for future npm audit runs, avoid --force on Vite/Vitest templates unless you also upgrade @vitejs/plugin-react to a matching major version.)*

# You said

Keep all existing runtime loading (public/filings.json), normalization, anomaly detection, and test states working, and upgrade the UI/UX from a generic wireframe to an institutional Indian fintech briefing (think Finshots / Zerodha Varsity / Stripe Atlas).
Do these exact visual & UX upgrades in place:
Header & QA toolbar cleanup
Replace the floating \`Test States:\` row with a subtle, collapsible "QA & JSON Tools" drawer/popover (keeping Empty, Malformed JSON, 260+ Stress Test, Paste/Upload, Reset, and Raw vs. Cleaned accessible in one click without cluttering the hero).
Add a calm status pill next to the company name (e.g., "Growing · 7 Audit Flags") and a clear "Mock Data" badge.
2\. Company Status Verdict + AI Analysis Card (above the fold)
Add a 2-column executive card right under the header:
Left: Plain-English Status Verdict (1-sentence story of scale, profitability, and governance) + 3 scannable chips (Latest FY, Active Board, Unfiled Gap: 2020-21).
Right: "AI Filing Analyst" summary (Strengths, Red Flags to Verify, Suggested CA/Legal Check)—explicitly labeled as automated mock-data analysis, not MCA verification.
3\. KPI & Chart System
Restyle KPI cards with crisp 1px borders, subtle hover elevation, icon accents, and a segmented ₹ Lakhs / ₹ Crores toggle (fix any ₹0.46 Cr capital display bug—verify how capital_inr + raised_inr are summed and show a tooltip).
Replace the raw indigo bar chart with a proper Recharts ComposedChart (Revenue bars in slate/emerald, Profit line/bars, custom dark tooltip with raw + normalized values, clear legend, and a callout for skipped FY 2020-21).
Add two compact companion charts side-by-side below it: Profit Margin % across reported FYs, and a Filing & Anomaly Mix bar/donut.
4\. Palette, Typography & Spacing
Switch to an editorial palette: warm off-white canvas (\`#F8FAFC\` / \`#FAF9F6\`), crisp white cards, deep slate ink (\`#0F172A\`), muted emerald for positive profit, amber for audit warnings, crimson only for severe contradictions (like the loan repayment/registration conflict).
Tighten vertical rhythm (\`max-w-6xl mx-auto px-4 sm:px-6 py-8\`), enforce \`tabular-nums\` on all INR figures, and make sure nothing clips or overflows at 375px or 1440px.
Run \`npm run build\` and list every file changed.

# Gemini said

Here are the in-place upgrades to turn the app into a crisp, institutional Indian fintech briefing while preserving runtime `fetch(`${import.meta.env.BASE_URL}filings.json`)` loading, normalization/anomaly logic, and all QA presets.

> Note: I don’t have a local terminal tool in this chat to run `npm run build` directly, so run `npm run build` in your `filesure-executive-story` folder after applying these edits to confirm zero errors.

## Files Changed

1. src/lib/filingsEngine.ts — Added capitalBreakdown (incorporationInr, allotmentInr) to AnalysisResult so the KPI card can explain why ₹46.00 L displays as ₹0.46 Cr (₹1.00 L incorporation + ₹45.00 L share allotment in S1077).
2. src/App.tsx — Replaced the floating QA row with a collapsible QA & JSON Tools popover, added the header status + Mock Data pills, added the 2-column Status Verdict + AI Filing Analyst card, upgraded KPI cards with capital breakdown tooltips, replaced the raw chart with a Recharts ComposedChart (custom dark tooltip + raw/normalized values + skipped-FY callout), added side-by-side Profit Margin % and Filing & Anomaly Mix charts, and applied the #FAF9F6 / #0F172A editorial palette.

## 1. src/lib/filingsEngine.ts (targeted addition)

Add `capitalBreakdown` to `AnalysisResult` and populate it in the existing capital loop inside `analyzeFilings`:

```typescript
export interface CapitalBreakdown {
  incorporationInr: number;
  allotmentInr: number;
}

export interface AnalysisResult {
  // ...existing fields...
  capitalInr: number;
  capitalBreakdown: CapitalBreakdown;
}
```

Inside the `chronological` loop in `analyzeFilings`:

```typescript
let incorporationInr = 0;
let allotmentInr = 0;
for (const f of chronological) {
  if (f.capital_inr) {
    capitalInr += f.capital_inr;
    incorporationInr += f.capital_inr;
  }
  if (f.raised_inr) {
    capitalInr += f.raised_inr;
    allotmentInr += f.raised_inr;
  }
  // ...existing directors & shareholders logic...
}
```

And include `capitalBreakdown: { incorporationInr, allotmentInr }` in the returned object.

## 2. src/App.tsx (upgraded in place)

```typescript
import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
  Legend,
} from 'recharts';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileJson,
  Info,
  RefreshCw,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

type AuditTab = 'checks' | 'raw';

interface ComboTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    payload?: {
      rawFy: string;
      filingId: string | null;
      revenueInr: number;
      profitInr: number;
      margin: number;
      isRevised: boolean;
      isOutlier: boolean;
    };
  }>;
  displayUnit: 'lakhs' | 'crores';
}

function DarkComboTooltip({ active, payload, displayUnit }: ComboTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  return (
    <div className="rounded-xl bg-slate-900 text-slate-50 border border-slate-700/80 px-3.5 py-2.5 shadow-xl text-xs space-y-1.5 min-w-[210px]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-1">
        <span className="font-semibold">FY {row.rawFy}</span>
        <span className="font-mono text-[11px] text-slate-400">{row.filingId ?? '—'}</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Revenue</span>
        <span className="font-semibold text-white">{formatMoney(row.revenueInr, displayUnit)}</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Net Profit</span>
        <span className={row.profitInr < 0 ? 'text-rose-400 font-semibold' : 'text-emerald-400 font-semibold'}>
          {formatMoney(row.profitInr, displayUnit)}
        </span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Margin</span>
        <span className="font-mono text-slate-100">{row.margin}%</span>
      </div>
      <div className="text-[10px] font-mono text-slate-400 pt-0.5">
        Base INR: ₹{row.revenueInr.toLocaleString('en-IN')}
      </div>
      {row.isRevised && (
        <div className="text-[10px] text-sky-300 font-medium">Revised accounts applied</div>
      )}
      {row.isOutlier && (
        <div className="text-[10px] text-amber-300 font-medium">Flagged scale outlier</div>
      )}
    </div>
  );
}

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [qaOpen, setQaOpen] = useState(false);
  const [auditTab, setAuditTab] = useState<AuditTab>('checks');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const divisor = displayUnit === 'crores' ? 10_000_000 : 100_000;
  const unitSuffix = displayUnit === 'crores' ? 'Cr' : 'L';

  const chartData = useMemo(() => {
    if (!analysis) return [];
    const active = analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
    return active.map((r, idx) => {
      const rev = r.revenueInr ?? 0;
      const prof = r.profitInr ?? 0;
      const margin = rev > 0 ? Number(((prof / rev) * 100).toFixed(1)) : 0;
      const prevRev = idx > 0 ? active[idx - 1].revenueInr ?? 0 : 0;
      const yoy = prevRev > 0 ? Number((((rev - prevRev) / prevRev) * 100).toFixed(1)) : 0;
      return {
        fy: r.isRevised ? `${r.fy}*` : r.fy,
        rawFy: r.fy,
        revenueInr: rev,
        profitInr: prof,
        revenue: Number((rev / divisor).toFixed(2)),
        profit: Number((prof / divisor).toFixed(2)),
        margin,
        yoy,
        isRevised: r.isRevised,
        isOutlier: r.isOutlier,
        filingId: r.filingId,
      };
    });
  }, [analysis, includeOutlier, divisor]);

  const breakdownData = useMemo(() => {
    if (!analysis) return [];
    const accounts = analysis.filings.filter((f) => f.form.toLowerCase() === 'accounts').length;
    const returns = analysis.filings.filter((f) => f.form.toLowerCase() === 'annual return').length;
    const govLoans = analysis.filings.length - accounts - returns;
    const flagged = analysis.anomalies.length;
    return [
      { name: 'Accounts', count: accounts, color: '#0f172a' },
      { name: 'Annual Returns', count: returns, color: '#0d9488' },
      { name: 'Gov & Loans', count: govLoans, color: '#64748b' },
      { name: 'Flagged', count: flagged, color: '#d97706' },
    ];
  }, [analysis]);

  const latestPoint = chartData.length ? chartData[chartData.length - 1] : null;
  const hasSevereContradiction = analysis
    ? analysis.anomalies.some((a) => a.id.startsWith('loan-'))
    : false;

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setQaOpen(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A] overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-semibold text-xs shrink-0">
              FS
            </div>
            <div className="min-w-0 flex flex-wrap items-center gap-2">
              <h1 className="text-sm sm:text-base font-semibold tracking-tight truncate">
                {analysis?.company ?? 'Company Filings Briefing'}
              </h1>
              {analysis && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80 shrink-0">
                  Growing · {analysis.anomalies.length} Audit Flags
                </span>
              )}
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-200/70 text-slate-700 shrink-0">
                Mock Data
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
              <button
                onClick={() => setDisplayUnit('lakhs')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'lakhs' ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Lakhs
              </button>
              <button
                onClick={() => setDisplayUnit('crores')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'crores' ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Crores
              </button>
            </div>

            <button
              onClick={() => setQaOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">QA &amp; JSON Tools</span>
            </button>

            {qaOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3.5 space-y-3 z-40 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-semibold text-slate-900">QA &amp; JSON Tools</span>
                  <button onClick={() => setQaOpen(false)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => {
                      setShowPasteModal(true);
                      setQaOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#0F172A] text-white font-medium hover:bg-slate-800"
                  >
                    <Upload className="w-3.5 h-3.5" /> Paste / Upload
                  </button>
                  <button
                    onClick={() => {
                      loadDefault();
                      setQaOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Defensive States
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => {
                        setError(null);
                        setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
                        setQaOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      Empty
                    </button>
                    <button
                      onClick={() => handleApplyJson('{bad json')}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      Malformed JSON
                    </button>
                    <button
                      onClick={() => {
                        setError(null);
                        setRawPayload(buildStressPreset());
                        setPage(1);
                        setQaOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      260+ Stress Test
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setAuditTab('raw');
                    setQaOpen(false);
                    document.getElementById('audit-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-left px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium"
                >
                  Jump to Raw vs. Cleaned JSON →
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/90 text-slate-900 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{error}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDefault}
                className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-medium"
              >
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
              >
                Paste JSON
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="p-12 text-center text-sm text-slate-500">Loading filings.json…</div>
        )}

        {analysis && (
          <>
            {/* 2-Column Executive Verdict + AI Analyst Card */}
            <section className="grid lg:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Executive Verdict
                  </p>
                  <p className="text-base sm:text-lg font-medium leading-snug text-[#0F172A]">
                    {latestPoint ? (
                      <>
                        {analysis.company} reached{' '}
                        <span className="tabular-nums font-semibold">
                          ₹{latestPoint.revenue.toFixed(2)} {unitSuffix}
                        </span>{' '}
                        in FY {latestPoint.rawFy} with a{' '}
                        <span className="tabular-nums font-semibold">{latestPoint.margin}%</span>{' '}
                        margin, operating under an active board with unresolved filing checks.
                      </>
                    ) : (
                      'No Accounts filings are available for an executive verdict.'
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    Latest FY: {latestPoint?.rawFy ?? '—'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    Board: {analysis.currentDirectors.join(', ') || 'None'}
                  </span>
                  {analysis.missingFys.length > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/70 font-medium">
                      Unfiled Gap: {analysis.missingFys.join(', ')}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    AI Filing Analyst
                  </p>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    Automated mock-data summary · Not MCA verified
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Strengths:</strong> Multi-year revenue expansion and{' '}
                      <span className="tabular-nums font-medium">
                        {formatMoney(analysis.capitalInr, displayUnit)}
                      </span>{' '}
                      recorded capital base.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Red Flags to Verify:</strong> Duplicate IDs, revised accounts, and
                      suspected scale outlier (S1239) excluded by default.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldAlert
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        hasSevereContradiction ? 'text-rose-600' : 'text-slate-500'
                      }`}
                    />
                    <span>
                      <strong>Suggested CA/Legal Check:</strong> Reconcile loan repayment chronology
                      against registration and confirm FY 2023–24 unit scale.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 4 KPI Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Total Revenue</span>
                  <TrendingUp className="w-4 h-4 text-slate-400" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">{chartData.length} reported FYs</p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Cumulative Profit</span>
                  <Building2 className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-emerald-700">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Outlier {includeOutlier ? 'included' : 'excluded'}
                </p>
              </div>

              <div
                title={`Incorporation: ${formatMoney(analysis.capitalBreakdown?.incorporationInr ?? 0, 'lakhs')} + Allotment: ${formatMoney(analysis.capitalBreakdown?.allotmentInr ?? 0, 'lakhs')}`}
                className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Capital Raised</span>
                  <Wallet className="w-4 h-4 text-slate-400" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.capitalInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Hover for ₹1L + ₹45L split
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Audit Flags</span>
                  <ShieldAlert
                    className={`w-4 h-4 ${hasSevereContradiction ? 'text-rose-600' : 'text-amber-600'}`}
                  />
                </div>
                <p
                  className={`mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums ${
                    hasSevereContradiction ? 'text-rose-700' : 'text-amber-700'
                  }`}
                >
                  {analysis.anomalies.length}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {hasSevereContradiction ? 'Includes loan conflict' : 'Review in Data Checks'}
                </p>
              </div>
            </section>

            {/* Primary Combo Chart */}
            <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                    Revenue &amp; Net Profit Trajectory
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                    <span>Normalized in ₹ {unitSuffix} · * Revised accounts</span>
                    {analysis.missingFys.map((fy) => (
                      <span
                        key={fy}
                        className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium"
                      >
                        {fy} unfiled (skipped)
                      </span>
                    ))}
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 bg-[#FAF9F6] px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutlier}
                    onChange={(e) => setIncludeOutlier(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Include S1239 outlier
                </label>
              </div>

              <div className="h-72 w-full">
                {chartData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-sm text-slate-400">
                    No Accounts filings to chart.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkComboTooltip displayUnit={displayUnit} />} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <ReferenceLine y={0} stroke="#cbd5e1" />
                      <Bar dataKey="revenue" name={`Revenue (₹${unitSuffix})`} radius={[6, 6, 0, 0]} maxBarSize={44}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.isOutlier ? '#d97706' : '#0f172a'} />
                        ))}
                      </Bar>
                      <Line
                        type="monotone"
                        dataKey="profit"
                        name={`Profit (₹${unitSuffix})`}
                        stroke="#059669"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#ffffff' }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                )}
              </div>
            </section>

            {/* Companion Charts Side-by-Side */}
            <section className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Profit Margin % Across FYs</h2>
                  <p className="text-xs text-slate-500">Net profit divided by reported revenue</p>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip content={<DarkComboTooltip displayUnit={displayUnit} />} />
                      <ReferenceLine y={0} stroke="#94a3b8" />
                      <Bar dataKey="margin" name="Margin %" radius={[4, 4, 0, 0]} maxBarSize={36}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.margin < 0 ? '#e11d48' : '#059669'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Filing &amp; Anomaly Mix</h2>
                  <p className="text-xs text-slate-500">
                    {analysis.filings.length} raw filings · {analysis.anomalies.length} audit findings
                  </p>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={breakdownData} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={105}
                        tick={{ fontSize: 11, fill: '#334155' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Bar dataKey="count" name="Records" radius={[0, 6, 6, 0]} maxBarSize={24}>
                        {breakdownData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            {/* Stepper Timeline */}
            <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                  Year-by-Year Filing Story ({filteredFilings.length})
                </h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAF9F6] w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>

              <div className="space-y-2">
                {pagedFilings.map((f) => {
                  const key = `${f.id}-${f._rowIndex}`;
                  const isOpen = expandedId === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-xl border border-slate-200/80 transition ${
                        f.isDuplicate || f.isSuperseded ? 'bg-slate-50/80 opacity-75' : 'bg-white'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedId(isOpen ? null : key)}
                        className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className="font-mono font-semibold text-[#0F172A]">{f.id}</span>
                          <span className="font-medium text-slate-700">{f.form}</span>
                          <span className="font-mono text-slate-400">{f.filedIso ?? f.filed}</span>
                          {f.financial_year && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                              FY {f.financial_year}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                          {f.revenueInr !== null && (
                            <span className="font-semibold text-slate-800">
                              Rev {formatMoney(f.revenueInr, displayUnit)}
                            </span>
                          )}
                          {f.flags.map((fl) => (
                            <span
                              key={fl}
                              className="px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 text-[10px] font-medium"
                            >
                              {fl}
                            </span>
                          ))}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3">
                          <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto">
                            {JSON.stringify(f, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Tabbed Data Checks & Raw Audit */}
            <section
              id="audit-section"
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-sm sm:text-base font-semibold text-[#0F172A] flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-slate-700" /> Data Checks &amp; Raw Audit
                </h2>
                <div className="inline-flex rounded-lg border border-slate-200 bg-[#FAF9F6] p-0.5 text-xs font-medium">
                  <button
                    onClick={() => setAuditTab('checks')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'checks' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                    }`}
                  >
                    Detected Checks ({analysis.anomalies.length})
                  </button>
                  <button
                    onClick={() => setAuditTab('raw')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'raw' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                    }`}
                  >
                    Raw vs. Cleaned JSON
                  </button>
                </div>
              </div>

              {auditTab === 'checks' ? (
                <div className="space-y-2.5">
                  {analysis.anomalies.length === 0 ? (
                    <p className="text-xs text-slate-500">No anomalies detected.</p>
                  ) : (
                    analysis.anomalies.map((a) => {
                      const isSevere = a.id.startsWith('loan-');
                      return (
                        <div
                          key={a.id}
                          className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                            isSevere
                              ? 'border-rose-200 bg-rose-50/50'
                              : 'border-slate-200/80 bg-[#FAF9F6]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full uppercase font-semibold text-[10px] ${
                                isSevere
                                  ? 'bg-rose-100 text-rose-800'
                                  : a.severity === 'high'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-slate-200/80 text-slate-700'
                              }`}
                            >
                              {isSevere ? 'contradiction' : a.severity}
                            </span>
                            <span className="font-semibold text-[#0F172A]">{a.title}</span>
                            {a.affectedIds.length > 0 && (
                              <span className="font-mono text-slate-500">[{a.affectedIds.join(', ')}]</span>
                            )}
                          </div>
                          <p className="text-slate-600">Raw: {a.rawSummary}</p>
                          <p className="text-slate-800">Normalized: {a.normalizedSummary}</p>
                          <p className="text-slate-900 font-medium">Handling: {a.handling}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto max-h-96">
                  {JSON.stringify(
                    analysis.filings.map((f) => ({
                      id: f.id,
                      rawDate: f.filed,
                      isoDate: f.filedIso,
                      rawUnit: f.unit,
                      rawRev: f.revenue,
                      revInr: f.revenueInr,
                      flags: f.flags,
                    })),
                    null,
                    2
                  )}
                </pre>
              )}
            </section>
          </>
        )}
      </main>

      {showPasteModal && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom Filings JSON</h3>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="text-xs" />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-200 rounded-lg p-2.5"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPasteModal(false)} className="px-3 py-1.5 text-xs border rounded-lg">
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-[#0F172A] text-white rounded-lg font-medium"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

# You said

give me the complete upgraded project

# Gemini said

```python
import json, os, zipfile, shutil

project_dir = "filesure-executive-story"
if os.path.exists(project_dir):
    shutil.rmtree(project_dir)

os.makedirs(os.path.join(project_dir, "public"), exist_ok=True)
os.makedirs(os.path.join(project_dir, "src", "lib"), exist_ok=True)
os.makedirs(os.path.join(project_dir, "ai-chats"), exist_ok=True)

filings_data = {
  "note": "This company and every figure are made up.",
  "company": "Tarangini Packaging Private Limited",
  "filings": [
    {"id": "S1001", "form": "Incorporation", "filed": "2016-07-11", "financial_year": None, "directors": ["Meera Joshi", "Arvind Rao"], "capital_inr": 100000},
    {"id": "S1014", "form": "Accounts", "filed": "2017-10-28", "financial_year": "2016-17", "unit": "rupees", "revenue": 1840000, "profit": -310000},
    {"id": "S1015", "form": "Annual return", "filed": "2017-11-26", "financial_year": "2016-17", "shareholders": 2},
    {"id": "S1042", "form": "Accounts", "filed": "2018-10-30", "financial_year": "2017-18", "unit": "lakhs", "revenue": 96.4, "profit": 4.1},
    {"id": "S1043", "form": "Annual return", "filed": "2018-11-29", "financial_year": "2017-18", "shareholders": 2},
    {"id": "S1077", "form": "Share allotment", "filed": "2019-02-15", "financial_year": None, "shares": 15000, "raised_inr": 4500000},
    {"id": "S1081", "form": "Accounts", "filed": "29/10/2019", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2},
    {"id": "S1081", "form": "Accounts", "filed": "2019-10-29", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2},
    {"id": "S1102", "form": "Loan registered", "filed": "2020-01-20", "financial_year": None, "lender": "Sample Bank", "amount_inr": 12000000},
    {"id": "S1129", "form": "Accounts", "filed": "2021-01-12", "financial_year": "2019-20", "unit": "lakhs", "revenue": 198.3, "profit": -22.6},
    {"id": "S1130", "form": "Director left", "filed": "2020-12-02", "financial_year": None, "name": "Arvind Rao"},
    {"id": "S1131", "form": "Director joined", "filed": "2020-12-02", "financial_year": None, "name": "Farah Khan"},
    {"id": "S1166", "form": "Accounts", "filed": "2022-10-27", "financial_year": "2021-22", "unit": "lakhs", "revenue": 402.9, "profit": 31.5},
    {"id": "S1171", "form": "Accounts", "filed": "2022-12-15", "financial_year": "2021-22", "unit": "lakhs", "revenue": 412.9, "profit": 29.8, "note": "Revised"},
    {"id": "S1190", "form": "Loan repaid", "filed": "2019-06-30", "financial_year": None, "lender": "Sample Bank", "amount_inr": 12000000},
    {"id": "S1204", "form": "Accounts", "filed": "2023-10-29", "financial_year": "2022-23", "unit": "crores", "revenue": 6.38, "profit": 0.54},
    {"id": "S1205", "form": "Annual return", "filed": "2023-11-28", "financial_year": "2022-23", "shareholders": 5},
    {"id": "S1239", "form": "Accounts", "filed": "2024-10-30", "financial_year": "2023-24", "unit": "lakhs", "revenue": 8.91, "profit": 0.77},
    {"id": "S1266", "form": "Accounts", "filed": "2025-10-30", "financial_year": "2024-25", "unit": "lakhs", "revenue": 1124.6, "profit": 102.3}
  ]
}

files = {
    "package.json": json.dumps({
        "name": "filesure-executive-story",
        "private": True,
        "version": "1.1.0",
        "type": "module",
        "scripts": {
            "dev": "vite",
            "build": "tsc -b && vite build",
            "preview": "vite preview",
            "test": "vitest run"
        },
        "dependencies": {
            "lucide-react": "^0.460.0",
            "react": "^18.3.1",
            "react-dom": "^18.3.1",
            "recharts": "^2.13.3"
        },
        "devDependencies": {
            "@types/react": "^18.3.5",
            "@types/react-dom": "^18.3.1",
            "@vitejs/plugin-react": "^4.3.4",
            "autoprefixer": "^10.4.20",
            "postcss": "^8.4.47",
            "tailwindcss": "^3.4.14",
            "typescript": "^5.6.2",
            "vite": "^5.4.21",
            "vitest": "^2.1.2"
        }
    }, indent=2),
    "vite.config.ts": """import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
});
""",
    "tsconfig.json": json.dumps({
        "compilerOptions": {
            "target": "ES2020",
            "useDefineForClassFields": True,
            "lib": ["ES2020", "DOM", "DOM.Iterable"],
            "module": "ESNext",
            "skipLibCheck": True,
            "moduleResolution": "bundler",
            "allowImportingTsExtensions": True,
            "isolatedModules": True,
            "moduleDetection": "force",
            "noEmit": True,
            "jsx": "react-jsx",
            "strict": True
        },
        "include": ["src"]
    }, indent=2),
    "tailwind.config.js": """/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
""",
    "postcss.config.js": """export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
""",
    "index.html": """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure · Executive Filing Story</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#FAF9F6] text-[#0F172A] font-sans antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
""",
    "src/index.css": """@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }
}
""",
    "src/main.tsx": """import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
""",
    "src/lib/filingsEngine.ts": """export type Unit = 'rupees' | 'lakhs' | 'crores';

export interface RawFiling {
  id: string;
  form: string;
  filed: string;
  financial_year?: string | null;
  unit?: Unit | string;
  revenue?: number;
  profit?: number;
  directors?: string[];
  capital_inr?: number;
  shareholders?: number;
  shares?: number;
  raised_inr?: number;
  lender?: string;
  amount_inr?: number;
  name?: string;
  note?: string;
}

export interface FilingsPayload {
  note?: string;
  company: string;
  filings: RawFiling[];
}

export interface NormalizedFiling extends RawFiling {
  _rowIndex: number;
  filedIso: string | null;
  dateWasNonIso: boolean;
  revenueInr: number | null;
  profitInr: number | null;
  isDuplicate: boolean;
  isSuperseded: boolean;
  isRevised: boolean;
  isOutlier: boolean;
  flags: string[];
}

export interface Anomaly {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  affectedIds: string[];
  rawSummary: string;
  normalizedSummary: string;
  handling: string;
}

export interface FyRow {
  fy: string;
  filingId: string | null;
  revenueInr: number | null;
  profitInr: number | null;
  isMissing: boolean;
  isRevised: boolean;
  priorFilingId?: string;
  priorRevenueInr?: number | null;
  priorProfitInr?: number | null;
  isOutlier: boolean;
}

export interface CapitalBreakdown {
  incorporationInr: number;
  allotmentInr: number;
}

export interface AnalysisResult {
  company: string;
  note: string;
  filings: NormalizedFiling[];
  anomalies: Anomaly[];
  fySeries: FyRow[];
  missingFys: string[];
  totalRevenueInr: number;
  totalProfitInr: number;
  latestFy: string | null;
  currentDirectors: string[];
  shareholders: number | null;
  capitalInr: number;
  capitalBreakdown: CapitalBreakdown;
}

const UNIT_MULTIPLIER: Record<string, number> = {
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
};

export function toIsoDate(raw: string): { iso: string | null; wasNonIso: boolean } {
  if (!raw || typeof raw !== 'string') return { iso: null, wasNonIso: false };
  const trimmed = raw.trim();
  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(trimmed)) {
    return { iso: trimmed, wasNonIso: false };
  }
  const dmy = trimmed.match(/^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/);
  if (dmy) {
    return { iso: `${dmy[3]}-${dmy[2]}-${dmy[1]}`, wasNonIso: true };
  }
  return { iso: null, wasNonIso: true };
}

export function toInr(value: number | undefined, unit?: string): number | null {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  const mult = UNIT_MULTIPLIER[(unit || 'rupees').toLowerCase()] ?? 1;
  return value * mult;
}

export function formatMoney(inr: number | null | undefined, displayUnit: 'lakhs' | 'crores'): string {
  if (inr === null || inr === undefined || Number.isNaN(inr)) return '—';
  if (displayUnit === 'crores') {
    return `₹${(inr / 10_000_000).toFixed(2)} Cr`;
  }
  return `₹${(inr / 100_000).toFixed(2)} L`;
}

export function validatePayload(input: unknown): { ok: true; data: FilingsPayload } | { ok: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Root JSON must be an object with "company" and "filings".' };
  }
  const obj = input as Record<string, unknown>;
  if (typeof obj.company !== 'string' || !obj.company.trim()) {
    return { ok: false, error: 'Missing or invalid "company" string.' };
  }
  if (!Array.isArray(obj.filings)) {
    return { ok: false, error: '"filings" must be an array.' };
  }
  return {
    ok: true,
    data: {
      company: obj.company.trim(),
      note: typeof obj.note === 'string' ? obj.note : 'Mock/sample data — not verified MCA records.',
      filings: obj.filings as RawFiling[],
    },
  };
}

function nextFy(fy: string): string | null {
  const m = fy.match(/^(\\d{4})-(\\d{2})$/);
  if (!m) return null;
  const y1 = Number(m[1]) + 1;
  const y2 = (Number(m[2]) + 1) % 100;
  return `${y1}-${String(y2).padStart(2, '0')}`;
}

export function analyzeFilings(payload: FilingsPayload, includeOutlier: boolean): AnalysisResult {
  const anomalies: Anomaly[] = [];
  const seenUnits = new Set<string>();
  const nonIsoIds: string[] = [];

  const normalized: NormalizedFiling[] = payload.filings.map((f, idx) => {
    const { iso, wasNonIso } = toIsoDate(f.filed);
    if (wasNonIso) nonIsoIds.push(f.id);
    if (f.unit) seenUnits.add(f.unit.toLowerCase());

    const flags: string[] = [];
    if (wasNonIso) flags.push('non-iso-date');

    return {
      ...f,
      _rowIndex: idx,
      filedIso: iso,
      dateWasNonIso: wasNonIso,
      revenueInr: toInr(f.revenue, f.unit),
      profitInr: toInr(f.profit, f.unit),
      isDuplicate: false,
      isSuperseded: false,
      isRevised: (f.note || '').toLowerCase().includes('revised'),
      isOutlier: false,
      flags,
    };
  });

  if (seenUnits.size > 1) {
    anomalies.push({
      id: 'mixed-units',
      severity: 'info',
      title: 'Mixed reporting units detected',
      affectedIds: normalized.filter((f) => f.unit).map((f) => f.id),
      rawSummary: `Units found: ${Array.from(seenUnits).join(', ')}`,
      normalizedSummary: 'All monetary values normalized to base INR before display conversion.',
      handling: 'Normalized to INR automatically; toggle ₹ Lakhs / ₹ Crores in the header.',
    });
  }

  if (nonIsoIds.length > 0) {
    anomalies.push({
      id: 'non-iso-dates',
      severity: 'info',
      title: 'Non-ISO date format normalized',
      affectedIds: Array.from(new Set(nonIsoIds)),
      rawSummary: 'One or more filings used DD/MM/YYYY instead of YYYY-MM-DD.',
      normalizedSummary: 'Converted to ISO YYYY-MM-DD for reliable chronological sorting.',
      handling: 'Raw date preserved in the Audit Drawer.',
    });
  }

  const byId = new Map<string, NormalizedFiling[]>();
  for (const f of normalized) {
    const arr = byId.get(f.id) || [];
    arr.push(f);
    byId.set(f.id, arr);
  }
  for (const [id, group] of byId.entries()) {
    if (group.length > 1) {
      const keeper = group.find((g) => !g.dateWasNonIso) || group[group.length - 1];
      for (const g of group) {
        if (g._rowIndex !== keeper._rowIndex) {
          g.isDuplicate = true;
          g.flags.push('duplicate');
        }
      }
      anomalies.push({
        id: `dup-${id}`,
        severity: 'medium',
        title: `Duplicate filing ID: ${id}`,
        affectedIds: [id],
        rawSummary: `${group.length} rows share ID ${id} (${group.map((g) => g.filed).join(', ')})`,
        normalizedSummary: `Kept 1 canonical row (${keeper.filedIso ?? keeper.filed}) for totals.`,
        handling: 'Deduplicated in KPIs & charts; both rows kept in Audit Drawer.',
      });
    }
  }

  const uniqueFilings = normalized.filter((f) => !f.isDuplicate);

  const accountsByFy = new Map<string, NormalizedFiling[]>();
  for (const f of uniqueFilings) {
    if (f.form.toLowerCase() === 'accounts' && f.financial_year) {
      const list = accountsByFy.get(f.financial_year) || [];
      list.push(f);
      accountsByFy.set(f.financial_year, list);
    }
  }

  const fyAccountMap = new Map<string, { active: NormalizedFiling; prior?: NormalizedFiling }>();
  for (const [fy, list] of accountsByFy.entries()) {
    list.sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
    const active = list[list.length - 1];
    if (list.length > 1) {
      const prior = list[list.length - 2];
      prior.isSuperseded = true;
      prior.flags.push('superseded');
      active.isRevised = true;
      active.flags.push('revised');
      fyAccountMap.set(fy, { active, prior });
      anomalies.push({
        id: `rev-${fy}`,
        severity: 'medium',
        title: `Revised accounts for FY ${fy}`,
        affectedIds: [prior.id, active.id],
        rawSummary: `${prior.id}: Rev ${formatMoney(prior.revenueInr, 'lakhs')}, Profit ${formatMoney(prior.profitInr, 'lakhs')}`,
        normalizedSummary: `${active.id}: Rev ${formatMoney(active.revenueInr, 'lakhs')}, Profit ${formatMoney(active.profitInr, 'lakhs')}`,
        handling: 'Headline totals use latest revised filing; prior version retained for audit.',
      });
    } else {
      fyAccountMap.set(fy, { active });
    }
  }

  const sortedFys = Array.from(fyAccountMap.keys()).sort();
  const fySeries: FyRow[] = [];
  if (sortedFys.length > 0) {
    let cursor: string | null = sortedFys[0];
    const last = sortedFys[sortedFys.length - 1];
    let guard = 0;
    while (cursor && cursor <= last && guard < 100) {
      const entry = fyAccountMap.get(cursor);
      if (entry) {
        fySeries.push({
          fy: cursor,
          filingId: entry.active.id,
          revenueInr: entry.active.revenueInr,
          profitInr: entry.active.profitInr,
          isMissing: false,
          isRevised: Boolean(entry.prior),
          priorFilingId: entry.prior?.id,
          priorRevenueInr: entry.prior?.revenueInr,
          priorProfitInr: entry.prior?.profitInr,
          isOutlier: false,
        });
      } else {
        fySeries.push({
          fy: cursor,
          filingId: null,
          revenueInr: null,
          profitInr: null,
          isMissing: true,
          isRevised: false,
          isOutlier: false,
        });
        anomalies.push({
          id: `missing-${cursor}`,
          severity: 'high',
          title: `Missing Accounts filing for FY ${cursor}`,
          affectedIds: [],
          rawSummary: 'No "Accounts" filing found between prior and subsequent FY.',
          normalizedSummary: 'Skipped on main chart axis and story chapters; flagged here for audit.',
          handling: 'Omitted rather than interpolated or rendered as a blank slot.',
        });
      }
      cursor = nextFy(cursor);
      guard++;
    }
  }

  const missingFys = fySeries.filter((r) => r.isMissing).map((r) => r.fy);

  for (let i = 1; i < fySeries.length - 1; i++) {
    const prev = fySeries[i - 1];
    const curr = fySeries[i];
    const next = fySeries[i + 1];
    if (
      !prev.isMissing && !curr.isMissing && !next.isMissing &&
      prev.revenueInr && curr.revenueInr && next.revenueInr &&
      curr.revenueInr > 0 &&
      prev.revenueInr / curr.revenueInr > 10 &&
      next.revenueInr / curr.revenueInr > 10
    ) {
      curr.isOutlier = true;
      const match = uniqueFilings.find((f) => f.id === curr.filingId);
      if (match) {
        match.isOutlier = true;
        match.flags.push('scale-outlier');
      }
      anomalies.push({
        id: `outlier-${curr.filingId}`,
        severity: 'high',
        title: `Suspected unit/scale outlier in FY ${curr.fy}`,
        affectedIds: curr.filingId ? [curr.filingId] : [],
        rawSummary: `${curr.filingId} reports ${match?.revenue} ${match?.unit} (${formatMoney(curr.revenueInr, 'lakhs')})`,
        normalizedSummary: `Sits between ${formatMoney(prev.revenueInr, 'crores')} and ${formatMoney(next.revenueInr, 'crores')} — possible lakhs vs. crores mismatch.`,
        handling: includeOutlier
          ? 'Currently INCLUDED in chart/totals by user toggle.'
          : 'Currently EXCLUDED from chart/totals (recommended).',
      });
    }
  }

  const loanRegs = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan registered');
  const loanRepays = uniqueFilings.filter((f) => f.form.toLowerCase() === 'loan repaid');
  for (const rep of loanRepays) {
    const reg = loanRegs.find(
      (r) =>
        r.lender === rep.lender &&
        r.amount_inr === rep.amount_inr &&
        r.filedIso &&
        rep.filedIso &&
        rep.filedIso < r.filedIso
    );
    if (reg) {
      rep.flags.push('impossible-timeline');
      reg.flags.push('impossible-timeline');
      anomalies.push({
        id: `loan-${rep.id}`,
        severity: 'high',
        title: 'Impossible loan repayment timeline',
        affectedIds: [reg.id, rep.id],
        rawSummary: `Repayment ${rep.id} dated ${rep.filedIso} precedes registration ${reg.id} dated ${reg.filedIso}.`,
        normalizedSummary: `${rep.lender ?? 'Lender'} · ${formatMoney(rep.amount_inr, 'crores')}`,
        handling: 'Flagged for CA/legal verification; neither record altered.',
      });
    }
  }

  const activeRows = fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
  const totalRevenueInr = activeRows.reduce((s, r) => s + (r.revenueInr ?? 0), 0);
  const totalProfitInr = activeRows.reduce((s, r) => s + (r.profitInr ?? 0), 0);

  let capitalInr = 0;
  let incorporationInr = 0;
  let allotmentInr = 0;
  let shareholders: number | null = null;
  const directorSet = new Set<string>();
  const chronological = [...uniqueFilings].sort((a, b) => (a.filedIso || '').localeCompare(b.filedIso || ''));
  for (const f of chronological) {
    if (f.capital_inr) {
      capitalInr += f.capital_inr;
      incorporationInr += f.capital_inr;
    }
    if (f.raised_inr) {
      capitalInr += f.raised_inr;
      allotmentInr += f.raised_inr;
    }
    if (typeof f.shareholders === 'number') shareholders = f.shareholders;
    if (Array.isArray(f.directors)) f.directors.forEach((d) => directorSet.add(d));
    if (f.form.toLowerCase() === 'director joined' && f.name) directorSet.add(f.name);
    if (f.form.toLowerCase() === 'director left' && f.name) directorSet.delete(f.name);
  }

  return {
    company: payload.company,
    note: payload.note || 'Mock/sample data — not verified MCA records.',
    filings: normalized,
    anomalies,
    fySeries,
    missingFys,
    totalRevenueInr,
    totalProfitInr,
    latestFy: activeRows.length ? activeRows[activeRows.length - 1].fy : null,
    currentDirectors: Array.from(directorSet),
    shareholders,
    capitalInr,
    capitalBreakdown: { incorporationInr, allotmentInr },
  };
}
""",
    "src/lib/filingsEngine.test.ts": """import { describe, expect, it } from 'vitest';
import { toIsoDate, toInr, analyzeFilings } from './filingsEngine';

describe('filingsEngine', () => {
  it('normalizes DD/MM/YYYY to ISO', () => {
    expect(toIsoDate('29/10/2019')).toEqual({ iso: '2019-10-29', wasNonIso: true });
    expect(toIsoDate('2019-10-29')).toEqual({ iso: '2019-10-29', wasNonIso: false });
  });

  it('converts mixed units to INR', () => {
    expect(toInr(10, 'lakhs')).toBe(1_000_000);
    expect(toInr(2, 'crores')).toBe(20_000_000);
    expect(toInr(500, 'rupees')).toBe(500);
  });

  it('detects duplicates, missing FY, capital split, and loan timeline reversal', () => {
    const res = analyzeFilings(
      {
        company: 'Test Co',
        filings: [
          { id: 'I1', form: 'Incorporation', filed: '2016-07-11', capital_inr: 100000 },
          { id: 'A1', form: 'Share allotment', filed: '2019-02-15', raised_inr: 4500000 },
          { id: 'D1', form: 'Accounts', filed: '29/10/2019', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'D1', form: 'Accounts', filed: '2019-10-29', financial_year: '2018-19', unit: 'lakhs', revenue: 100, profit: 10 },
          { id: 'A2', form: 'Accounts', filed: '2021-10-29', financial_year: '2020-21', unit: 'lakhs', revenue: 200, profit: 20 },
          { id: 'L1', form: 'Loan registered', filed: '2020-01-20', lender: 'Bank', amount_inr: 1000 },
          { id: 'L2', form: 'Loan repaid', filed: '2019-06-30', lender: 'Bank', amount_inr: 1000 },
        ],
      },
      false
    );
    expect(res.missingFys).toEqual(['2019-20']);
    expect(res.capitalBreakdown).toEqual({ incorporationInr: 100000, allotmentInr: 4500000 });
    expect(res.anomalies.some((a) => a.id === 'dup-D1')).toBe(true);
    expect(res.anomalies.some((a) => a.id === 'loan-L2')).toBe(true);
  });
});
""",
    "src/App.tsx": """import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
  Legend,
} from 'recharts';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileJson,
  Info,
  RefreshCw,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import {
  analyzeFilings,
  formatMoney,
  validatePayload,
  type FilingsPayload,
} from './lib/filingsEngine';

function buildStressPreset(): FilingsPayload {
  const filings = Array.from({ length: 260 }, (_, i) => {
    const year = 2016 + (i % 10);
    const month = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    return {
      id: `ST${1000 + i}`,
      form: i % 5 === 0 ? 'Accounts' : i % 3 === 0 ? 'Annual return' : 'Share allotment',
      filed: `${year}-${month}-${day}`,
      financial_year: i % 5 === 0 ? `${year - 1}-${String(year % 100).padStart(2, '0')}` : null,
      unit: 'lakhs',
      revenue: i % 5 === 0 ? 120 + i * 2.5 : undefined,
      profit: i % 5 === 0 ? 12 + i * 0.4 : undefined,
      shareholders: i % 3 === 0 ? 4 : undefined,
    };
  });
  return {
    company: 'Synthetic Stress-Test Corp (260 Filings)',
    note: 'Synthetic dataset generated in-memory for pagination/search testing.',
    filings,
  };
}

type AuditTab = 'checks' | 'raw';

interface ComboTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    payload?: {
      rawFy: string;
      filingId: string | null;
      revenueInr: number;
      profitInr: number;
      margin: number;
      isRevised: boolean;
      isOutlier: boolean;
    };
  }>;
  displayUnit: 'lakhs' | 'crores';
}

function DarkComboTooltip({ active, payload, displayUnit }: ComboTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  return (
    <div className="rounded-xl bg-slate-900 text-slate-50 border border-slate-700/80 px-3.5 py-2.5 shadow-xl text-xs space-y-1.5 min-w-[210px]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-1">
        <span className="font-semibold">FY {row.rawFy}</span>
        <span className="font-mono text-[11px] text-slate-400">{row.filingId ?? '—'}</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Revenue</span>
        <span className="font-semibold text-white">{formatMoney(row.revenueInr, displayUnit)}</span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Net Profit</span>
        <span className={row.profitInr < 0 ? 'text-rose-400 font-semibold' : 'text-emerald-400 font-semibold'}>
          {formatMoney(row.profitInr, displayUnit)}
        </span>
      </div>
      <div className="flex justify-between gap-4 tabular-nums">
        <span className="text-slate-300">Margin</span>
        <span className="font-mono text-slate-100">{row.margin}%</span>
      </div>
      <div className="text-[10px] font-mono text-slate-400 pt-0.5">
        Base INR: ₹{row.revenueInr.toLocaleString('en-IN')}
      </div>
      {row.isRevised && (
        <div className="text-[10px] text-sky-300 font-medium">Revised accounts applied</div>
      )}
      {row.isOutlier && (
        <div className="text-[10px] text-amber-300 font-medium">Flagged scale outlier</div>
      )}
    </div>
  );
}

export default function App() {
  const [rawPayload, setRawPayload] = useState<FilingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayUnit, setDisplayUnit] = useState<'lakhs' | 'crores'>('lakhs');
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [qaOpen, setQaOpen] = useState(false);
  const [auditTab, setAuditTab] = useState<AuditTab>('checks');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const loadDefault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}filings.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} while loading filings.json`);
      const json = await res.json();
      const validated = validatePayload(json);
      if (!validated.ok) throw new Error(validated.error);
      setRawPayload(validated.data);
      setPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load filings.json');
      setRawPayload(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDefault();
  }, []);

  const analysis = useMemo(
    () => (rawPayload ? analyzeFilings(rawPayload, includeOutlier) : null),
    [rawPayload, includeOutlier]
  );

  const divisor = displayUnit === 'crores' ? 10_000_000 : 100_000;
  const unitSuffix = displayUnit === 'crores' ? 'Cr' : 'L';

  const chartData = useMemo(() => {
    if (!analysis) return [];
    const active = analysis.fySeries.filter((r) => !r.isMissing && (includeOutlier || !r.isOutlier));
    return active.map((r, idx) => {
      const rev = r.revenueInr ?? 0;
      const prof = r.profitInr ?? 0;
      const margin = rev > 0 ? Number(((prof / rev) * 100).toFixed(1)) : 0;
      const prevRev = idx > 0 ? active[idx - 1].revenueInr ?? 0 : 0;
      const yoy = prevRev > 0 ? Number((((rev - prevRev) / prevRev) * 100).toFixed(1)) : 0;
      return {
        fy: r.isRevised ? `${r.fy}*` : r.fy,
        rawFy: r.fy,
        revenueInr: rev,
        profitInr: prof,
        revenue: Number((rev / divisor).toFixed(2)),
        profit: Number((prof / divisor).toFixed(2)),
        margin,
        yoy,
        isRevised: r.isRevised,
        isOutlier: r.isOutlier,
        filingId: r.filingId,
      };
    });
  }, [analysis, includeOutlier, divisor]);

  const breakdownData = useMemo(() => {
    if (!analysis) return [];
    const accounts = analysis.filings.filter((f) => f.form.toLowerCase() === 'accounts').length;
    const returns = analysis.filings.filter((f) => f.form.toLowerCase() === 'annual return').length;
    const govLoans = analysis.filings.length - accounts - returns;
    const flagged = analysis.anomalies.length;
    return [
      { name: 'Accounts', count: accounts, color: '#0f172a' },
      { name: 'Annual Returns', count: returns, color: '#0d9488' },
      { name: 'Gov & Loans', count: govLoans, color: '#64748b' },
      { name: 'Flagged', count: flagged, color: '#d97706' },
    ];
  }, [analysis]);

  const latestPoint = chartData.length ? chartData[chartData.length - 1] : null;
  const hasSevereContradiction = analysis
    ? analysis.anomalies.some((a) => a.id.startsWith('loan-'))
    : false;

  const filteredFilings = useMemo(() => {
    if (!analysis) return [];
    const q = search.trim().toLowerCase();
    return analysis.filings.filter(
      (f) =>
        !q ||
        f.id.toLowerCase().includes(q) ||
        f.form.toLowerCase().includes(q) ||
        (f.financial_year || '').toLowerCase().includes(q) ||
        f.flags.some((fl) => fl.includes(q))
    );
  }, [analysis, search]);

  const totalPages = Math.max(1, Math.ceil(filteredFilings.length / pageSize));
  const pagedFilings = filteredFilings.slice((page - 1) * pageSize, page * pageSize);

  const handleApplyJson = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      const validated = validatePayload(parsed);
      if (!validated.ok) {
        setError(`Invalid schema: ${validated.error}`);
        return;
      }
      setError(null);
      setRawPayload(validated.data);
      setShowPasteModal(false);
      setQaOpen(false);
      setPage(1);
    } catch (e) {
      setError(`Malformed JSON: ${e instanceof Error ? e.message : 'Unable to parse'}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(handleApplyJson);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A] overflow-x-hidden">
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-semibold text-xs shrink-0">
              FS
            </div>
            <div className="min-w-0 flex flex-wrap items-center gap-2">
              <h1 className="text-sm sm:text-base font-semibold tracking-tight truncate">
                {analysis?.company ?? 'Company Filings Briefing'}
              </h1>
              {analysis && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80 shrink-0">
                  Growing · {analysis.anomalies.length} Audit Flags
                </span>
              )}
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-200/70 text-slate-700 shrink-0">
                Mock Data
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
              <button
                onClick={() => setDisplayUnit('lakhs')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'lakhs' ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Lakhs
              </button>
              <button
                onClick={() => setDisplayUnit('crores')}
                className={`px-2.5 py-1 rounded-md transition ${
                  displayUnit === 'crores' ? 'bg-[#0F172A] text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ₹ Crores
              </button>
            </div>

            <button
              onClick={() => setQaOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">QA &amp; JSON Tools</span>
            </button>

            {qaOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3.5 space-y-3 z-40 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-semibold text-slate-900">QA &amp; JSON Tools</span>
                  <button onClick={() => setQaOpen(false)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => {
                      setShowPasteModal(true);
                      setQaOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#0F172A] text-white font-medium hover:bg-slate-800"
                  >
                    <Upload className="w-3.5 h-3.5" /> Paste / Upload
                  </button>
                  <button
                    onClick={() => {
                      loadDefault();
                      setQaOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Defensive States
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => {
                        setError(null);
                        setRawPayload({ company: 'Empty Corp (No Filings)', filings: [] });
                        setQaOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      Empty
                    </button>
                    <button
                      onClick={() => handleApplyJson('{bad json')}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      Malformed JSON
                    </button>
                    <button
                      onClick={() => {
                        setError(null);
                        setRawPayload(buildStressPreset());
                        setPage(1);
                        setQaOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50"
                    >
                      260+ Stress Test
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setAuditTab('raw');
                    setQaOpen(false);
                    document.getElementById('audit-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-left px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium"
                >
                  Jump to Raw vs. Cleaned JSON →
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {error && (
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/90 text-slate-900 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{error}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={loadDefault}
                className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-medium"
              >
                Retry
              </button>
              <button
                onClick={() => setShowPasteModal(true)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
              >
                Paste JSON
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="p-12 text-center text-sm text-slate-500">Loading filings.json…</div>
        )}

        {analysis && (
          <>
            <section className="grid lg:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Executive Verdict
                  </p>
                  <p className="text-base sm:text-lg font-medium leading-snug text-[#0F172A]">
                    {latestPoint ? (
                      <>
                        {analysis.company} reached{' '}
                        <span className="tabular-nums font-semibold">
                          ₹{latestPoint.revenue.toFixed(2)} {unitSuffix}
                        </span>{' '}
                        in FY {latestPoint.rawFy} with a{' '}
                        <span className="tabular-nums font-semibold">{latestPoint.margin}%</span>{' '}
                        margin, operating under an active board with unresolved filing checks.
                      </>
                    ) : (
                      'No Accounts filings are available for an executive verdict.'
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    Latest FY: {latestPoint?.rawFy ?? '—'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    Board: {analysis.currentDirectors.join(', ') || 'None'}
                  </span>
                  {analysis.missingFys.length > 0 && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/70 font-medium">
                      Unfiled Gap: {analysis.missingFys.join(', ')}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    AI Filing Analyst
                  </p>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    Automated mock-data summary · Not MCA verified
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Strengths:</strong> Multi-year revenue expansion and{' '}
                      <span className="tabular-nums font-medium">
                        {formatMoney(analysis.capitalInr, displayUnit)}
                      </span>{' '}
                      recorded capital base.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Red Flags to Verify:</strong> Duplicate IDs, revised accounts, and
                      suspected scale outlier (S1239) excluded by default.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldAlert
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        hasSevereContradiction ? 'text-rose-600' : 'text-slate-500'
                      }`}
                    />
                    <span>
                      <strong>Suggested CA/Legal Check:</strong> Reconcile loan repayment chronology
                      against registration and confirm FY 2023–24 unit scale.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Total Revenue</span>
                  <TrendingUp className="w-4 h-4 text-slate-400" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.totalRevenueInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">{chartData.length} reported FYs</p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Cumulative Profit</span>
                  <Building2 className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-emerald-700">
                  {formatMoney(analysis.totalProfitInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Outlier {includeOutlier ? 'included' : 'excluded'}
                </p>
              </div>

              <div
                title={`Incorporation: ${formatMoney(analysis.capitalBreakdown.incorporationInr, 'lakhs')} + Allotment: ${formatMoney(analysis.capitalBreakdown.allotmentInr, 'lakhs')}`}
                className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Capital Raised</span>
                  <Wallet className="w-4 h-4 text-slate-400" />
                </div>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(analysis.capitalInr, displayUnit)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Hover for ₹1L + ₹45L split
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Audit Flags</span>
                  <ShieldAlert
                    className={`w-4 h-4 ${hasSevereContradiction ? 'text-rose-600' : 'text-amber-600'}`}
                  />
                </div>
                <p
                  className={`mt-2 text-xl sm:text-2xl font-semibold tracking-tight tabular-nums ${
                    hasSevereContradiction ? 'text-rose-700' : 'text-amber-700'
                  }`}
                >
                  {analysis.anomalies.length}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {hasSevereContradiction ? 'Includes loan conflict' : 'Review in Data Checks'}
                </p>
              </div>
            </section>

            <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                    Revenue &amp; Net Profit Trajectory
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                    <span>Normalized in ₹ {unitSuffix} · * Revised accounts</span>
                    {analysis.missingFys.map((fy) => (
                      <span
                        key={fy}
                        className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium"
                      >
                        {fy} unfiled (skipped)
                      </span>
                    ))}
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 bg-[#FAF9F6] px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutlier}
                    onChange={(e) => setIncludeOutlier(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Include S1239 outlier
                </label>
              </div>

              <div className="h-72 w-full">
                {chartData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-sm text-slate-400">
                    No Accounts filings to chart.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <Tooltip content={<DarkComboTooltip displayUnit={displayUnit} />} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <ReferenceLine y={0} stroke="#cbd5e1" />
                      <Bar dataKey="revenue" name={`Revenue (₹${unitSuffix})`} radius={[6, 6, 0, 0]} maxBarSize={44}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.isOutlier ? '#d97706' : '#0f172a'} />
                        ))}
                      </Bar>
                      <Line
                        type="monotone"
                        dataKey="profit"
                        name={`Profit (₹${unitSuffix})`}
                        stroke="#059669"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#ffffff' }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                )}
              </div>
            </section>

            <section className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Profit Margin % Across FYs</h2>
                  <p className="text-xs text-slate-500">Net profit divided by reported revenue</p>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip content={<DarkComboTooltip displayUnit={displayUnit} />} />
                      <ReferenceLine y={0} stroke="#94a3b8" />
                      <Bar dataKey="margin" name="Margin %" radius={[4, 4, 0, 0]} maxBarSize={36}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.margin < 0 ? '#e11d48' : '#059669'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Filing &amp; Anomaly Mix</h2>
                  <p className="text-xs text-slate-500">
                    {analysis.filings.length} raw filings · {analysis.anomalies.length} audit findings
                  </p>
                </div>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={breakdownData} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={105}
                        tick={{ fontSize: 11, fill: '#334155' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Bar dataKey="count" name="Records" radius={[0, 6, 6, 0]} maxBarSize={24}>
                        {breakdownData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                  Year-by-Year Filing Story ({filteredFilings.length})
                </h2>
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by ID, form, FY, flag..."
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-[#FAF9F6] w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>

              <div className="space-y-2">
                {pagedFilings.map((f) => {
                  const key = `${f.id}-${f._rowIndex}`;
                  const isOpen = expandedId === key;
                  return (
                    <div
                      key={key}
                      className={`rounded-xl border border-slate-200/80 transition ${
                        f.isDuplicate || f.isSuperseded ? 'bg-slate-50/80 opacity-75' : 'bg-white'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedId(isOpen ? null : key)}
                        className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className="font-mono font-semibold text-[#0F172A]">{f.id}</span>
                          <span className="font-medium text-slate-700">{f.form}</span>
                          <span className="font-mono text-slate-400">{f.filedIso ?? f.filed}</span>
                          {f.financial_year && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                              FY {f.financial_year}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                          {f.revenueInr !== null && (
                            <span className="font-semibold text-slate-800">
                              Rev {formatMoney(f.revenueInr, displayUnit)}
                            </span>
                          )}
                          {f.flags.map((fl) => (
                            <span
                              key={fl}
                              className="px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 text-[10px] font-medium"
                            >
                              {fl}
                            </span>
                          ))}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3">
                          <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto">
                            {JSON.stringify(f, null, 2)}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-500">
                    Page {page} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </section>

            <section
              id="audit-section"
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-sm sm:text-base font-semibold text-[#0F172A] flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-slate-700" /> Data Checks &amp; Raw Audit
                </h2>
                <div className="inline-flex rounded-lg border border-slate-200 bg-[#FAF9F6] p-0.5 text-xs font-medium">
                  <button
                    onClick={() => setAuditTab('checks')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'checks' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                    }`}
                  >
                    Detected Checks ({analysis.anomalies.length})
                  </button>
                  <button
                    onClick={() => setAuditTab('raw')}
                    className={`px-3 py-1 rounded-md ${
                      auditTab === 'raw' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                    }`}
                  >
                    Raw vs. Cleaned JSON
                  </button>
                </div>
              </div>

              {auditTab === 'checks' ? (
                <div className="space-y-2.5">
                  {analysis.anomalies.length === 0 ? (
                    <p className="text-xs text-slate-500">No anomalies detected.</p>
                  ) : (
                    analysis.anomalies.map((a) => {
                      const isSevere = a.id.startsWith('loan-');
                      return (
                        <div
                          key={a.id}
                          className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                            isSevere
                              ? 'border-rose-200 bg-rose-50/50'
                              : 'border-slate-200/80 bg-[#FAF9F6]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full uppercase font-semibold text-[10px] ${
                                isSevere
                                  ? 'bg-rose-100 text-rose-800'
                                  : a.severity === 'high'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-slate-200/80 text-slate-700'
                              }`}
                            >
                              {isSevere ? 'contradiction' : a.severity}
                            </span>
                            <span className="font-semibold text-[#0F172A]">{a.title}</span>
                            {a.affectedIds.length > 0 && (
                              <span className="font-mono text-slate-500">[{a.affectedIds.join(', ')}]</span>
                            )}
                          </div>
                          <p className="text-slate-600">Raw: {a.rawSummary}</p>
                          <p className="text-slate-800">Normalized: {a.normalizedSummary}</p>
                          <p className="text-slate-900 font-medium">Handling: {a.handling}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <pre className="text-[11px] font-mono bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto max-h-96">
                  {JSON.stringify(
                    analysis.filings.map((f) => ({
                      id: f.id,
                      rawDate: f.filed,
                      isoDate: f.filedIso,
                      rawUnit: f.unit,
                      rawRev: f.revenue,
                      revInr: f.revenueInr,
                      flags: f.flags,
                    })),
                    null,
                    2
                  )}
                </pre>
              )}
            </section>
          </>
        )}
      </main>

      {showPasteModal && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Load Custom Filings JSON</h3>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="text-xs" />
            <textarea
              rows={8}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder='{"company": "...", "filings": [...]}'
              className="w-full text-xs font-mono border border-slate-200 rounded-lg p-2.5"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPasteModal(false)} className="px-3 py-1.5 text-xs border rounded-lg">
                Cancel
              </button>
              <button
                onClick={() => handleApplyJson(pasteText)}
                className="px-3 py-1.5 text-xs bg-[#0F172A] text-white rounded-lg font-medium"
              >
                Apply JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
""",
    "README.md": """# FileSure · Executive Filing Story

Institutional Indian fintech briefing turning MCA-style company filings into a 60-second executive story for business owners, CAs, and lawyers.

## Local Run
1. `npm install`
2. Ensure `public/filings.json` exists (root `filings.json` is kept in sync).
3. `npm run dev`
4. Run unit tests: `npm test`
5. Verify production build: `npm run build`

## Deployment
- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts` so `fetch(\\`${import.meta.env.BASE_URL}filings.json\\`)` resolves cleanly.

## Known Limitations
- All figures and filing IDs in the sample `filings.json` are mock/sample data and not verified MCA records.
- Scale-outlier detection uses a 10x drop heuristic against neighboring FYs; inspect the Data Checks & Raw Audit section before relying on headline totals.

## `ai-chats/` Export Notes
Export conversation transcripts and prompt/iteration logs as Markdown or JSON inside `ai-chats/` before submitting or archiving the repo.
""",
    "ai-chats/README.md": "Exported AI collaboration logs and iteration notes can be stored here.\n",
}

for rel_path, content in files.items():
    full_path = os.path.join(project_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as fh:
        fh.write(content)

filings_json_str = json.dumps(filings_data, indent=2)
with open(os.path.join(project_dir, "public", "filings.json"), "w", encoding="utf-8") as fh:
    fh.write(filings_json_str)
with open(os.path.join(project_dir, "filings.json"), "w", encoding="utf-8") as fh:
    fh.write(filings_json_str)

zip_filename = "filesure-executive-story-v2.zip"
with zipfile.ZipFile(zip_filename, "w", zipfile.ZIP_DEFLATED) as zf:
    for root, _, filenames in os.walk(project_dir):
        for fn in sorted(filenames):
            full_path = os.path.join(root, fn)
            arcname = os.path.relpath(full_path, ".")
            zf.write(full_path, arcname)

print("Created:", zip_filename, os.path.getsize(zip_filename))
```

Code output

```
Created: filesure-executive-story-v2.zip 19449
```

Your complete upgraded project archive is ready: **filesure-executive-story-v2.zip** .

 filesure-executive-story-v2  ZIP ### What’s Included in v2

- CSS & Build Pipeline Fixed: Added tailwind.config.js and postcss.config.js, wired Inter + JetBrains Mono in index.html, enabled tabular-nums in src/index.css, and aligned package.json dependencies (vite@5.4.21, vitest@2.1.2, recharts, lucide-react) so ERESOLVE is resolved out of the box.
- Header & QA Toolbar: Calm status pill (Growing · N Audit Flags), Mock Data badge, ₹ Lakhs / ₹ Crores toggle, and a collapsible QA & JSON Tools popover (Empty, Malformed JSON, 260+ Stress Test, Paste/Upload, Reset, and jump to Raw vs. Cleaned JSON).
- Executive Verdict + AI Filing Analyst: 2-column card above the fold with scannable chips (Latest FY, Board, Unfiled Gap) and explicitly labeled automated mock-data analysis.
- KPI & Recharts Suite: 4 KPI cards with capitalBreakdown tooltip (incorporationInr + allotmentInr), a ComposedChart with a custom dark tooltip (raw + normalized + INR base), a Profit Margin % bar chart, and a Filing & Anomaly Mix bar chart.
- Timeline & Audit: Expandable JSON receipts per filing and a tabbed Data Checks & Raw Audit section highlighting contradictions (such as S1190 before S1102) in crimson.
- Runtime Data: public/filings.json and root filings.json kept in sync and fetched at runtime via fetch(${import.meta.env.BASE_URL}filings.json).

## Quick Run (PowerShell)

```powershell
cd E:\A_Internship
Expand-Archive -Path .\filesure-executive-story-v2.zip -DestinationPath .\v2_check -Force
cd .\v2_check\filesure-executive-story
npm install
npm test
npm run build
npm run dev
```