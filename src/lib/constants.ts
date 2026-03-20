import { rules } from "./rules";

// All CPD rule values sourced from rules.json — update that file if HKICPA changes its requirements
export const CYCLE_LENGTH_YEARS = rules.cycle.lengthYears;
export const TOTAL_REQUIRED_HOURS = rules.cycle.totalRequiredHours;
export const ANNUAL_VERIFIABLE_MINIMUM = rules.cycle.annualVerifiableMinimum;
export const DEFAULT_NON_VERIFIABLE_CAP = rules.cycle.defaultNonVerifiableCap;
export const MAX_HOURS_PER_ENTRY = rules.validation.maxHoursPerEntry;
export const MAX_DESCRIPTION_LENGTH = rules.validation.maxDescriptionLength;

export const STORAGE_KEYS = {
  ENTRIES: "cpd-tracker-entries",
  SETTINGS: "cpd-tracker-settings",
  SCHEMA_VERSION: "cpd-tracker-schema-version",
} as const;

export const CURRENT_SCHEMA_VERSION = 1;

export const DISCLAIMER_TEXT =
  "This tool is for reference only. For official compliance requirements, please refer to HKICPA official publications.";

export const RULES_LAST_UPDATED = rules.lastUpdated;
