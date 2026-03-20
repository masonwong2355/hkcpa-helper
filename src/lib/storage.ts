import {
  CPDEntry,
  Settings,
  DEFAULT_SETTINGS,
  DEFAULT_EXEMPTIONS,
} from "./types";
import { STORAGE_KEYS, CURRENT_SCHEMA_VERSION } from "./constants";
import { validateEntries } from "./validators";

export function loadEntries(): readonly CPDEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ENTRIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return validateEntries(parsed);
  } catch {
    return [];
  }
}

export function saveEntries(entries: readonly CPDEntry[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
}

export function loadSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    const rawEx = parsed.exemptions;
    return {
      membershipStartDate: parsed.membershipStartDate ?? null,
      memberType: parsed.memberType ?? "non-practising",
      nonVerifiableCap:
        typeof parsed.nonVerifiableCap === "number"
          ? parsed.nonVerifiableCap
          : 60,
      currentCycleStartYear:
        typeof parsed.currentCycleStartYear === "number"
          ? parsed.currentCycleStartYear
          : DEFAULT_SETTINGS.currentCycleStartYear,
      exemptions: {
        longTermIllness: rawEx?.longTermIllness === true,
        retirement: rawEx?.retirement === true,
        nonPractisingExemption: rawEx?.nonPractisingExemption === true,
      },
      additionalQualifications: Array.isArray(parsed.additionalQualifications)
        ? parsed.additionalQualifications
        : [],
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function exportData(): string {
  const entries = loadEntries();
  const settings = loadSettings();
  return JSON.stringify(
    {
      version: CURRENT_SCHEMA_VERSION,
      entries,
      settings,
      exportedAt: new Date().toISOString(),
    },
    null,
    2,
  );
}

export function importData(jsonString: string): {
  entries: readonly CPDEntry[];
  settings: Settings;
} {
  const parsed = JSON.parse(jsonString);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("Invalid import data: expected an object");
  }
  const entries = validateEntries(parsed.entries);
  const rawEx = parsed.settings?.exemptions;
  const settings: Settings = {
    membershipStartDate: parsed.settings?.membershipStartDate ?? null,
    memberType: parsed.settings?.memberType ?? "non-practising",
    nonVerifiableCap:
      typeof parsed.settings?.nonVerifiableCap === "number"
        ? parsed.settings.nonVerifiableCap
        : 60,
    currentCycleStartYear:
      typeof parsed.settings?.currentCycleStartYear === "number"
        ? parsed.settings.currentCycleStartYear
        : DEFAULT_SETTINGS.currentCycleStartYear,
    exemptions: {
      longTermIllness: rawEx?.longTermIllness === true,
      retirement: rawEx?.retirement === true,
      nonPractisingExemption: rawEx?.nonPractisingExemption === true,
    },
    additionalQualifications: Array.isArray(parsed.settings?.additionalQualifications)
      ? parsed.settings.additionalQualifications
      : [],
  };
  return { entries, settings };
}

export function clearAllData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.ENTRIES);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.SCHEMA_VERSION);
}
