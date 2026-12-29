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
