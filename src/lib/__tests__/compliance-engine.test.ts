import { describe, it, expect } from 'vitest';
import {
  calculateYearCompliance,
  calculateCycleCompliance,
} from '../compliance-engine';
import { CPDEntry, Settings } from '../types';

const baseSettings: Settings = {
  membershipStartDate: null,
  memberType: 'non-practising',
  nonVerifiableCap: 60,
  currentCycleStartYear: 2024,
};

function makeEntry(overrides: Partial<CPDEntry> = {}): CPDEntry {
  return {
    id: 'test-1',
    date: '2024-06-15',
    hours: 5,
    type: 'verifiable',
    category: 'technical',
    description: 'Test entry',
    createdAt: '2024-01-01T00:00:00Z',
    ...overrides,
  };
}

describe('calculateYearCompliance', () => {
  it('returns zero totals for empty entries', () => {
    const result = calculateYearCompliance([], 2024, baseSettings);
    expect(result.year).toBe(2024);
    expect(result.totalHours).toBe(0);
    expect(result.verifiableHours).toBe(0);
    expect(result.nonVerifiableHours).toBe(0);
    expect(result.requiredVerifiable).toBe(20);
    expect(result.isVerifiableCompliant).toBe(false);
  });

  it('filters entries by year correctly', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 10 }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 8 }),
      makeEntry({ id: '3', date: '2024-09-01', hours: 12 }),
    ];
    const result = calculateYearCompliance(entries, 2024, baseSettings);
    expect(result.verifiableHours).toBe(22);
    expect(result.totalHours).toBe(22);
  });

  it('separates verifiable and non-verifiable hours', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 15, type: 'verifiable' }),
      makeEntry({ id: '2', date: '2024-06-01', hours: 10, type: 'non-verifiable' }),
      makeEntry({ id: '3', date: '2024-09-01', hours: 5, type: 'verifiable' }),
    ];
    const result = calculateYearCompliance(entries, 2024, baseSettings);
    expect(result.verifiableHours).toBe(20);
    expect(result.nonVerifiableHours).toBe(10);
    expect(result.totalHours).toBe(30);
  });

  it('marks verifiable compliant when >= 20 hours', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20 }),
    ];
    const result = calculateYearCompliance(entries, 2024, baseSettings);
    expect(result.isVerifiableCompliant).toBe(true);
  });

  it('marks verifiable non-compliant when < 20 hours', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 19 }),
    ];
    const result = calculateYearCompliance(entries, 2024, baseSettings);
    expect(result.isVerifiableCompliant).toBe(false);
  });

  it('uses pro-rated verifiable requirement for new members', () => {
    const settings: Settings = {
      ...baseSettings,
      membershipStartDate: '2024-07-01',
    };
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-08-01', hours: 10 }),
    ];
    const result = calculateYearCompliance(entries, 2024, settings);
    // July start: required = ceil(20 * 6/12) = 10
    expect(result.requiredVerifiable).toBe(10);
    expect(result.isVerifiableCompliant).toBe(true);
  });
});

describe('calculateCycleCompliance', () => {
  it('returns correct cycle range', () => {
    const result = calculateCycleCompliance([], 2024, baseSettings);
    expect(result.cycleStartYear).toBe(2024);
    expect(result.cycleEndYear).toBe(2026);
    expect(result.years).toHaveLength(3);
  });

  it('returns zero totals for empty entries', () => {
    const result = calculateCycleCompliance([], 2024, baseSettings);
    expect(result.totalHours).toBe(0);
    expect(result.totalVerifiable).toBe(0);
    expect(result.totalNonVerifiable).toBe(0);
    expect(result.requiredTotal).toBe(120);
    expect(result.isFullyCompliant).toBe(false);
  });

  it('sums hours across all years in cycle', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20 }),
      makeEntry({ id: '2', date: '2025-06-01', hours: 25 }),
      makeEntry({ id: '3', date: '2026-09-01', hours: 30 }),
      makeEntry({ id: '4', date: '2024-05-01', hours: 10, type: 'non-verifiable' }),
      makeEntry({ id: '5', date: '2025-05-01', hours: 15, type: 'non-verifiable' }),
      makeEntry({ id: '6', date: '2026-05-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalVerifiable).toBe(75);
    expect(result.totalNonVerifiable).toBe(45);
    expect(result.totalHours).toBe(120);
  });

  it('detects non-verifiable over cap', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 21, type: 'non-verifiable' }),
      makeEntry({ id: '3', date: '2026-03-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalNonVerifiable).toBe(61);
    expect(result.isNonVerifiableOverCap).toBe(true);
  });

  it('reports non-verifiable within cap', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '3', date: '2026-03-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalNonVerifiable).toBe(60);
    expect(result.isNonVerifiableOverCap).toBe(false);
  });

  it('marks fully compliant when all checks pass', () => {
    const entries: readonly CPDEntry[] = [
      // verifiable: 20 per year = 60 total
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '3', date: '2026-03-01', hours: 20, type: 'verifiable' }),
      // non-verifiable: 20 per year = 60 total (at cap)
      makeEntry({ id: '4', date: '2024-06-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '5', date: '2025-06-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '6', date: '2026-06-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalHours).toBe(120);
    expect(result.isTotalCompliant).toBe(true);
    expect(result.isNonVerifiableOverCap).toBe(false);
    expect(result.isFullyCompliant).toBe(true);
  });

  it('marks not fully compliant when total hours insufficient', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '3', date: '2026-03-01', hours: 20, type: 'verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalHours).toBe(60);
    expect(result.isTotalCompliant).toBe(false);
    expect(result.isFullyCompliant).toBe(false);
  });

  it('marks not fully compliant when one year misses verifiable minimum', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 19, type: 'verifiable' }), // under!
      makeEntry({ id: '3', date: '2026-03-01', hours: 21, type: 'verifiable' }),
      makeEntry({ id: '4', date: '2024-06-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '5', date: '2025-06-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '6', date: '2026-06-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalHours).toBe(120);
    expect(result.isTotalCompliant).toBe(true);
    expect(result.isFullyCompliant).toBe(false);
  });

  it('marks not fully compliant when non-verifiable exceeds cap', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2024-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '2', date: '2025-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '3', date: '2026-03-01', hours: 20, type: 'verifiable' }),
      makeEntry({ id: '4', date: '2024-06-01', hours: 21, type: 'non-verifiable' }),
      makeEntry({ id: '5', date: '2025-06-01', hours: 20, type: 'non-verifiable' }),
      makeEntry({ id: '6', date: '2026-06-01', hours: 20, type: 'non-verifiable' }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalHours).toBe(121);
    expect(result.isTotalCompliant).toBe(true);
    expect(result.isNonVerifiableOverCap).toBe(true);
    expect(result.isFullyCompliant).toBe(false);
  });

  it('excludes entries outside cycle range', () => {
    const entries: readonly CPDEntry[] = [
      makeEntry({ id: '1', date: '2023-12-31', hours: 10 }),
      makeEntry({ id: '2', date: '2024-01-01', hours: 5 }),
      makeEntry({ id: '3', date: '2027-01-01', hours: 10 }),
    ];
    const result = calculateCycleCompliance(entries, 2024, baseSettings);
    expect(result.totalHours).toBe(5);
  });

  it('includes nonVerifiableCap from settings', () => {
    const settings: Settings = { ...baseSettings, nonVerifiableCap: 40 };
    const result = calculateCycleCompliance([], 2024, settings);
    expect(result.nonVerifiableCap).toBe(40);
  });
});
