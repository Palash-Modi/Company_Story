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
