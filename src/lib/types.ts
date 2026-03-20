export type CPDCategory =
  | "ethics"
  | "technical"
  | "management"
  | "professional-skills"
  | "other";

export interface CPDEntry {
  readonly id: string;
  readonly date: string; // ISO date string (YYYY-MM-DD)
  readonly hours: number; // Positive number, max 24
  readonly type: "verifiable" | "non-verifiable";
  readonly category: CPDCategory;
  readonly description: string; // Max 500 chars
  readonly createdAt: string; // ISO datetime
}

export interface Exemptions {
  readonly longTermIllness: boolean;
  readonly retirement: boolean;
  readonly nonPractisingExemption: boolean;
}

export type AdditionalQualification = "acca" | "cfa" | "tihk";

export interface Settings {
  readonly membershipStartDate: string | null; // ISO date or null
  readonly memberType: "non-practising" | "practising";
  readonly nonVerifiableCap: number; // Default 60
  readonly currentCycleStartYear: number; // e.g., 2024
  readonly exemptions: Exemptions;
  readonly additionalQualifications: readonly AdditionalQualification[];
}

export interface YearCompliance {
  readonly year: number;
  readonly totalHours: number;
  readonly verifiableHours: number;
  readonly nonVerifiableHours: number;
  readonly requiredVerifiable: number; // 20 or pro-rated
  readonly isVerifiableCompliant: boolean;
}

export interface CycleCompliance {
  readonly cycleStartYear: number;
  readonly cycleEndYear: number;
  readonly years: readonly YearCompliance[];
  readonly totalHours: number;
  readonly totalVerifiable: number;
  readonly totalNonVerifiable: number;
  readonly requiredTotal: number; // 120 or pro-rated
  readonly nonVerifiableCap: number;
  readonly isNonVerifiableOverCap: boolean;
  readonly isTotalCompliant: boolean;
  readonly isFullyCompliant: boolean; // all checks pass
}

export const CPD_CATEGORY_LABELS: Record<CPDCategory, string> = {
  ethics: "Ethics",
  technical: "Technical",
  management: "Management",
  "professional-skills": "Professional Skills",
  other: "Other",
};

export const DEFAULT_EXEMPTIONS: Exemptions = {
  longTermIllness: false,
  retirement: false,
  nonPractisingExemption: false,
};

export const DEFAULT_SETTINGS: Settings = {
  membershipStartDate: null,
  memberType: "non-practising",
  nonVerifiableCap: 60,
  currentCycleStartYear: new Date().getFullYear() - 2,
  exemptions: DEFAULT_EXEMPTIONS,
  additionalQualifications: [],
};
