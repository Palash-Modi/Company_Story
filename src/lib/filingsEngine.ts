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
