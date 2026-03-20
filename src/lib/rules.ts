import rulesData from './rules.json';

export interface CycleRules {
  readonly lengthYears: number;
  readonly totalRequiredHours: number;
  readonly annualVerifiableMinimum: number;
  readonly defaultNonVerifiableCap: number;
}

export interface ValidationRules {
  readonly maxHoursPerEntry: number;
  readonly maxDescriptionLength: number;
}

export interface VersionedRules {
  readonly version: number;
  readonly effectiveFrom: string;
  readonly cycle: CycleRules;
  readonly validation: ValidationRules;
  readonly deadlineMonth: number;
  readonly deadlineDay: number;
  readonly notes: readonly string[];
}

export interface CrossRecognition {
  readonly name: string;
  readonly fullName: string;
  readonly annualRequired: number;
  readonly cycleLengthYears: number;
  readonly verifiableRequired: number;
  readonly recognitionNote: string;
  readonly categories: readonly string[];
}

export interface CPDRules {
  readonly currentVersion: string;
  readonly lastUpdated: string;
  readonly source: string;
  readonly cycle: CycleRules;
  readonly validation: ValidationRules;
  readonly deadlineMonth: number;
  readonly deadlineDay: number;
}

const versionsMap = rulesData.versions as unknown as Record<string, VersionedRules>;

// Available rule versions (e.g. "2024", "2025", "2026")
export const RULE_VERSIONS = Object.keys(versionsMap).sort((a, b) => b.localeCompare(a));

// Get rules for a specific version year
export function getRulesForVersion(version: string): VersionedRules {
  return versionsMap[version] ?? versionsMap[rulesData.currentVersion];
}

// Cross-recognition data
export const crossRecognition = rulesData.crossRecognition as unknown as Record<string, CrossRecognition>;

// Default rules (current version) — used by constants.ts
const currentRules = getRulesForVersion(rulesData.currentVersion);

export const rules: CPDRules = {
  currentVersion: rulesData.currentVersion,
  lastUpdated: rulesData.lastUpdated,
  source: rulesData.source,
  cycle: currentRules.cycle,
  validation: currentRules.validation,
  deadlineMonth: currentRules.deadlineMonth,
  deadlineDay: currentRules.deadlineDay,
};
