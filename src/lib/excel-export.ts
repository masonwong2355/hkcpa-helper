import * as XLSX from 'xlsx';
import { CPDEntry, CPDCategory, Settings, DEFAULT_SETTINGS, DEFAULT_EXEMPTIONS } from './types';
import { loadEntries, loadSettings } from './storage';

// ── Export ──────────────────────────────────────────────

interface ExcelRow {
  readonly Date: string;
  readonly Hours: number;
  readonly Type: string;
  readonly Category: string;
  readonly Description: string;
}

const CATEGORY_DISPLAY: Record<string, string> = {
  ethics: 'Ethics',
  technical: 'Technical',
  management: 'Management',
  'professional-skills': 'Professional Skills',
  other: 'Other',
};

const CATEGORY_REVERSE: Record<string, CPDCategory> = {
  ethics: 'ethics',
  technical: 'technical',
  management: 'management',
  'professional skills': 'professional-skills',
  other: 'other',
};

function entriesToRows(entries: readonly CPDEntry[]): readonly ExcelRow[] {
  const sorted = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  return sorted.map(e => ({
    Date: e.date,
    Hours: e.hours,
    Type: e.type === 'verifiable' ? 'Verifiable' : 'Non-Verifiable',
    Category: CATEGORY_DISPLAY[e.category] ?? e.category,
    Description: e.description,
  }));
}

function settingsToRows(settings: Settings): readonly Record<string, string>[] {
  return [
    { Setting: 'Member Type', Value: settings.memberType },
    { Setting: 'Membership Start Date', Value: settings.membershipStartDate ?? '' },
    { Setting: 'Non-Verifiable Cap', Value: String(settings.nonVerifiableCap) },
    { Setting: 'Cycle Start Year', Value: String(settings.currentCycleStartYear) },
    { Setting: 'Long-term Illness Exemption', Value: settings.exemptions.longTermIllness ? 'Yes' : 'No' },
    { Setting: 'Retirement Exemption', Value: settings.exemptions.retirement ? 'Yes' : 'No' },
    { Setting: 'Non-Practising Exemption', Value: settings.exemptions.nonPractisingExemption ? 'Yes' : 'No' },
  ];
}

export function exportToExcel(): void {
  const entries = loadEntries();
  const settings = loadSettings();

  const wb = XLSX.utils.book_new();

  const entryRows = entriesToRows(entries);
  const ws1 = XLSX.utils.json_to_sheet([...entryRows]);
  ws1['!cols'] = [
    { wch: 12 },
    { wch: 8 },
    { wch: 16 },
    { wch: 20 },
    { wch: 50 },
  ];
  XLSX.utils.book_append_sheet(wb, ws1, 'CPD Entries');

  const sRows = settingsToRows(settings);
  const ws2 = XLSX.utils.json_to_sheet([...sRows]);
  ws2['!cols'] = [
    { wch: 30 },
    { wch: 20 },
  ];
  XLSX.utils.book_append_sheet(wb, ws2, 'Settings');

  const filename = `cpd-data-${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(wb, filename);
}

// ── Import ──────────────────────────────────────────────

function parseCategory(raw: string): CPDCategory {
  const key = (raw ?? '').trim().toLowerCase();
  return CATEGORY_REVERSE[key] ?? 'other';
}

function parseType(raw: string): 'verifiable' | 'non-verifiable' {
  const lower = (raw ?? '').trim().toLowerCase();
  if (lower === 'non-verifiable' || lower === 'non verifiable' || lower === 'nv') {
    return 'non-verifiable';
  }
  return 'verifiable';
}

const MAX_IMPORT_ENTRIES = 5000;

function rowsToEntries(rows: Record<string, unknown>[]): readonly CPDEntry[] {
  const entries: CPDEntry[] = [];
  const capped = rows.slice(0, MAX_IMPORT_ENTRIES);
  for (const row of capped) {
    const date = String(row['Date'] ?? '').trim();
    const hours = Number(row['Hours']);
    const type = parseType(String(row['Type'] ?? ''));
    const category = parseCategory(String(row['Category'] ?? ''));
    const description = String(row['Description'] ?? '').trim();

    if (!date || isNaN(hours) || hours <= 0) continue;

    entries.push({
      id: crypto.randomUUID(),
      date,
      hours,
      type,
      category,
      description,
      createdAt: new Date().toISOString(),
    });
  }
  return entries;
}

function rowsToSettings(rows: Record<string, unknown>[]): Settings {
  const map = new Map<string, string>();
  for (const row of rows) {
    const key = String(row['Setting'] ?? '').trim().toLowerCase();
    const value = String(row['Value'] ?? '').trim();
    if (key) map.set(key, value);
  }

  const memberType = map.get('member type') === 'practising' ? 'practising' as const : 'non-practising' as const;
  const membershipStartDate = map.get('membership start date') || null;
  const nonVerifiableCap = parseInt(map.get('non-verifiable cap') ?? '60', 10) || 60;
  const cycleStartYear = parseInt(map.get('cycle start year') ?? '', 10) || DEFAULT_SETTINGS.currentCycleStartYear;

  return {
    memberType,
    membershipStartDate: membershipStartDate && membershipStartDate !== 'N/A' ? membershipStartDate : null,
    nonVerifiableCap,
    currentCycleStartYear: cycleStartYear,
    exemptions: {
      longTermIllness: map.get('long-term illness exemption')?.toLowerCase() === 'yes',
      retirement: map.get('retirement exemption')?.toLowerCase() === 'yes',
      nonPractisingExemption: map.get('non-practising exemption')?.toLowerCase() === 'yes',
    },
    additionalQualifications: [],
  };
}

export function importFromExcel(buffer: ArrayBuffer): {
  entries: readonly CPDEntry[];
  settings: Settings;
} {
  const wb = XLSX.read(buffer, { type: 'array' });

  // Parse entries from first sheet
  const entriesSheet = wb.Sheets[wb.SheetNames[0]];
  const entryRows = entriesSheet
    ? XLSX.utils.sheet_to_json<Record<string, unknown>>(entriesSheet)
    : [];
  const entries = rowsToEntries(entryRows);

  // Parse settings from second sheet (if exists)
  const settingsSheet = wb.SheetNames.length > 1 ? wb.Sheets[wb.SheetNames[1]] : null;
  const settingsRows = settingsSheet
    ? XLSX.utils.sheet_to_json<Record<string, unknown>>(settingsSheet)
    : [];
  const settings = settingsRows.length > 0
    ? rowsToSettings(settingsRows)
    : DEFAULT_SETTINGS;

  return { entries, settings };
}
