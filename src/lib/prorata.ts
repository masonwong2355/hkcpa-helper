import { Settings } from "./types";
import { ANNUAL_VERIFIABLE_MINIMUM, TOTAL_REQUIRED_HOURS } from "./constants";

function hasActiveExemption(settings: Settings): boolean {
  const ex = settings.exemptions;
  return ex.longTermIllness || ex.retirement || ex.nonPractisingExemption;
}

export function calculateProRataFactor(
  membershipStartDate: string,
  year: number,
): number {
  const startDate = new Date(membershipStartDate);
  const memberYear = startDate.getFullYear();

  if (year !== memberYear) return 1.0;

  const startMonth = startDate.getMonth() + 1; // 1-12
  const remainingMonths = 12 - startMonth + 1; // inclusive of start month
  return remainingMonths / 12;
}

export function calculateRequiredVerifiable(
  year: number,
  settings: Settings,
): number {
  if (hasActiveExemption(settings)) return 0;
  if (!settings.membershipStartDate) return ANNUAL_VERIFIABLE_MINIMUM;

  const factor = calculateProRataFactor(settings.membershipStartDate, year);
  return Math.ceil(ANNUAL_VERIFIABLE_MINIMUM * factor);
}

export function calculateRequiredTotal(
  cycleStartYear: number,
  settings: Settings,
): number {
  if (hasActiveExemption(settings)) return 0;
  if (!settings.membershipStartDate) return TOTAL_REQUIRED_HOURS;

  const factor = calculateProRataFactor(
    settings.membershipStartDate,
    cycleStartYear,
  );
  const firstYearPortion = (TOTAL_REQUIRED_HOURS / 3) * factor;
  const remainingPortion = (TOTAL_REQUIRED_HOURS / 3) * 2;
  return Math.ceil(firstYearPortion + remainingPortion);
}
