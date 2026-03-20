import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  loadEntries,
  saveEntries,
  loadSettings,
  saveSettings,
  exportData,
  importData,
  clearAllData,
} from '../storage';
import { CPDEntry, Settings, DEFAULT_SETTINGS } from '../types';
import { STORAGE_KEYS, CURRENT_SCHEMA_VERSION } from '../constants';

// Mock localStorage
const store: Record<string, string> = {};
const mockLocalStorage = {
  getItem: vi.fn((key: string) => store[key] ?? null),
  setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
  removeItem: vi.fn((key: string) => { delete store[key]; }),
  clear: vi.fn(() => { Object.keys(store).forEach(k => delete store[k]); }),
  get length() { return Object.keys(store).length; },
  key: vi.fn((i: number) => Object.keys(store)[i] ?? null),
};

// Attach to global
Object.defineProperty(globalThis, 'window', { value: globalThis, writable: true });
Object.defineProperty(globalThis, 'localStorage', { value: mockLocalStorage, writable: true });

function validEntry(overrides: Partial<CPDEntry> = {}): CPDEntry {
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

beforeEach(() => {
  Object.keys(store).forEach(k => delete store[k]);
  vi.clearAllMocks();
});

describe('loadEntries', () => {
  it('returns empty array when no data stored', () => {
    expect(loadEntries()).toEqual([]);
  });

  it('returns empty array for invalid JSON', () => {
    store[STORAGE_KEYS.ENTRIES] = 'not json';
    expect(loadEntries()).toEqual([]);
  });

  it('loads and validates stored entries', () => {
    const entries = [validEntry()];
    store[STORAGE_KEYS.ENTRIES] = JSON.stringify(entries);
    const result = loadEntries();
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('test-1');
  });

  it('filters out invalid entries from stored data', () => {
    const data = [
      validEntry(),
      { invalid: true },
    ];
    store[STORAGE_KEYS.ENTRIES] = JSON.stringify(data);
    const result = loadEntries();
    expect(result).toHaveLength(1);
  });
});

describe('saveEntries', () => {
  it('saves entries to localStorage', () => {
    const entries = [validEntry()];
    saveEntries(entries);
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      STORAGE_KEYS.ENTRIES,
      JSON.stringify(entries)
    );
  });
});

describe('loadSettings', () => {
  it('returns default settings when no data stored', () => {
    const result = loadSettings();
    expect(result.membershipStartDate).toBeNull();
    expect(result.memberType).toBe('non-practising');
    expect(result.nonVerifiableCap).toBe(60);
  });

  it('returns default settings for invalid JSON', () => {
    store[STORAGE_KEYS.SETTINGS] = 'not json';
    const result = loadSettings();
    expect(result.nonVerifiableCap).toBe(60);
  });

  it('loads stored settings correctly', () => {
    const settings: Settings = {
      membershipStartDate: '2024-06-15',
      memberType: 'practising',
      nonVerifiableCap: 40,
      currentCycleStartYear: 2023,
    };
    store[STORAGE_KEYS.SETTINGS] = JSON.stringify(settings);
    const result = loadSettings();
    expect(result.membershipStartDate).toBe('2024-06-15');
    expect(result.memberType).toBe('practising');
    expect(result.nonVerifiableCap).toBe(40);
    expect(result.currentCycleStartYear).toBe(2023);
  });

  it('fills in defaults for missing fields', () => {
    store[STORAGE_KEYS.SETTINGS] = JSON.stringify({});
    const result = loadSettings();
    expect(result.membershipStartDate).toBeNull();
    expect(result.memberType).toBe('non-practising');
    expect(result.nonVerifiableCap).toBe(60);
  });

  it('handles non-number nonVerifiableCap gracefully', () => {
    store[STORAGE_KEYS.SETTINGS] = JSON.stringify({ nonVerifiableCap: 'bad' });
    const result = loadSettings();
    expect(result.nonVerifiableCap).toBe(60);
  });
});

describe('saveSettings', () => {
  it('saves settings to localStorage', () => {
    const settings: Settings = {
      membershipStartDate: '2024-01-01',
      memberType: 'practising',
      nonVerifiableCap: 50,
      currentCycleStartYear: 2024,
    };
    saveSettings(settings);
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      STORAGE_KEYS.SETTINGS,
      JSON.stringify(settings)
    );
  });
});

describe('exportData', () => {
  it('exports entries, settings, version, and timestamp', () => {
    const entries = [validEntry()];
    store[STORAGE_KEYS.ENTRIES] = JSON.stringify(entries);
    store[STORAGE_KEYS.SETTINGS] = JSON.stringify({
      membershipStartDate: null,
      memberType: 'non-practising',
      nonVerifiableCap: 60,
      currentCycleStartYear: 2024,
    });

    const exported = exportData();
    const parsed = JSON.parse(exported);
    expect(parsed.version).toBe(CURRENT_SCHEMA_VERSION);
    expect(parsed.entries).toHaveLength(1);
    expect(parsed.settings).toBeDefined();
    expect(parsed.exportedAt).toBeDefined();
  });
});

describe('importData', () => {
  it('imports valid data and saves to storage', () => {
    const data = {
      version: 1,
      entries: [validEntry()],
      settings: {
        membershipStartDate: '2024-01-01',
        memberType: 'practising',
        nonVerifiableCap: 40,
        currentCycleStartYear: 2024,
      },
    };
    const result = importData(JSON.stringify(data));
    expect(result.entries).toHaveLength(1);
    expect(result.settings.memberType).toBe('practising');
    expect(result.settings.nonVerifiableCap).toBe(40);
  });

  it('handles missing settings in import gracefully', () => {
    const data = {
      entries: [validEntry()],
    };
    const result = importData(JSON.stringify(data));
    expect(result.settings.membershipStartDate).toBeNull();
    expect(result.settings.memberType).toBe('non-practising');
    expect(result.settings.nonVerifiableCap).toBe(60);
  });

  it('filters invalid entries during import', () => {
    const data = {
      entries: [validEntry(), { bad: true }],
      settings: {},
    };
    const result = importData(JSON.stringify(data));
    expect(result.entries).toHaveLength(1);
  });

  it('throws on invalid JSON', () => {
    expect(() => importData('not json')).toThrow();
  });
});

describe('clearAllData', () => {
  it('removes all storage keys', () => {
    store[STORAGE_KEYS.ENTRIES] = 'data';
    store[STORAGE_KEYS.SETTINGS] = 'data';
    store[STORAGE_KEYS.SCHEMA_VERSION] = 'data';
    clearAllData();
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.ENTRIES);
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.SETTINGS);
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.SCHEMA_VERSION);
  });
});
