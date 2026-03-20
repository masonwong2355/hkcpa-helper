import { CPDEntry, CycleCompliance, YearCompliance, Settings } from './types';
import { calculateRequiredVerifiable, calculateRequiredTotal } from './prorata';
import { CYCLE_LENGTH_YEARS } from './constants';

function sumHours(entries: readonly CPDEntry[], type: 'verifiable' | 'non-verifiable'): number {
  return entries
    .filter(e => e.type === type)
    .reduce((sum, e) => sum + e.hours, 0);
}

export function calculateYearCompliance(
  entries: readonly CPDEntry[],
  year: number,
  settings: Settings
): YearCompliance {
  const yearEntries = entries.filter(e => {
    const entryYear = new Date(e.date).getFullYear();
    return entryYear === year;
  });

  const verifiable = sumHours(yearEntries, 'verifiable');
  const nonVerifiable = sumHours(yearEntries, 'non-verifiable');
  const requiredVerifiable = calculateRequiredVerifiable(year, settings);

  return {
    year,
    totalHours: verifiable + nonVerifiable,
    verifiableHours: verifiable,
    nonVerifiableHours: nonVerifiable,
    requiredVerifiable,
    isVerifiableCompliant: verifiable >= requiredVerifiable,
  };
}

export function calculateCycleCompliance(
  entries: readonly CPDEntry[],
  cycleStartYear: number,
  settings: Settings
): CycleCompliance {
  const cycleEndYear = cycleStartYear + CYCLE_LENGTH_YEARS - 1;
  const years: YearCompliance[] = [];

  for (let year = cycleStartYear; year <= cycleEndYear; year++) {
    years.push(calculateYearCompliance(entries, year, settings));
  }

  const totalHours = years.reduce((sum, y) => sum + y.totalHours, 0);
  const totalVerifiable = years.reduce((sum, y) => sum + y.verifiableHours, 0);
  const totalNonVerifiable = years.reduce((sum, y) => sum + y.nonVerifiableHours, 0);
  const requiredTotal = calculateRequiredTotal(cycleStartYear, settings);
  const isNonVerifiableOverCap = totalNonVerifiable > settings.nonVerifiableCap;

  const isTotalCompliant = totalHours >= requiredTotal;
  const allYearsVerifiableCompliant = years.every(y => y.isVerifiableCompliant);
  const isFullyCompliant = isTotalCompliant && allYearsVerifiableCompliant && !isNonVerifiableOverCap;

  return {
    cycleStartYear,
    cycleEndYear,
    years,
    totalHours,
    totalVerifiable,
    totalNonVerifiable,
    requiredTotal,
    nonVerifiableCap: settings.nonVerifiableCap,
    isNonVerifiableOverCap,
    isTotalCompliant,
    isFullyCompliant,
  };
}
