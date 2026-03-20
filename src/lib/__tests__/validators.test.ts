import { describe, it, expect } from 'vitest';
import { validateEntry, validateSettings, validateEntries, ValidationError } from '../validators';
import { CPDEntry } from '../types';

function validEntry(): Partial<CPDEntry> {
  return {
    id: 'test-1',
    date: '2024-06-15',
    hours: 5,
    type: 'verifiable',
    category: 'technical',
    description: 'Test CPD entry',
    createdAt: '2024-01-01T00:00:00Z',
  };
}

describe('validateEntry', () => {
  it('returns no errors for a valid entry', () => {
    const errors = validateEntry(validEntry());
    expect(errors).toHaveLength(0);
  });

  // Date validation
  it('requires date', () => {
    const entry = { ...validEntry(), date: undefined };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'date', message: 'Date is required' });
  });

  it('requires date in YYYY-MM-DD format', () => {
    const entry = { ...validEntry(), date: '15/06/2024' };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'date', message: 'Date must be in YYYY-MM-DD format' });
  });

  it('rejects invalid date values', () => {
    const entry = { ...validEntry(), date: '2024-13-45' };
    const errors = validateEntry(entry);
    const dateErrors = errors.filter(e => e.field === 'date');
    expect(dateErrors.length).toBeGreaterThan(0);
  });

  it('accepts empty string date as missing', () => {
    const entry = { ...validEntry(), date: '' };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'date', message: 'Date is required' });
  });

  // Hours validation
  it('requires hours', () => {
    const entry = { ...validEntry(), hours: undefined };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'hours', message: 'Hours are required' });
  });

  it('rejects zero hours', () => {
    const entry = { ...validEntry(), hours: 0 };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'hours', message: 'Hours must be a positive number' });
  });

  it('rejects negative hours', () => {
    const entry = { ...validEntry(), hours: -1 };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'hours', message: 'Hours must be a positive number' });
  });

  it('rejects hours exceeding max (24)', () => {
    const entry = { ...validEntry(), hours: 25 };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'hours', message: 'Hours cannot exceed 24' });
  });

  it('accepts hours at max boundary (24)', () => {
    const entry = { ...validEntry(), hours: 24 };
    const errors = validateEntry(entry);
    expect(errors.filter(e => e.field === 'hours')).toHaveLength(0);
  });

  it('rejects non-number hours', () => {
    const entry = { ...validEntry(), hours: 'five' as unknown as number };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'hours', message: 'Hours must be a positive number' });
  });

  // Type validation
  it('requires type', () => {
    const entry = { ...validEntry(), type: undefined };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'type', message: 'Type is required' });
  });

  it('rejects invalid type', () => {
    const entry = { ...validEntry(), type: 'informal' as CPDEntry['type'] };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'type', message: 'Type must be verifiable or non-verifiable' });
  });

  it('accepts verifiable type', () => {
    const entry = { ...validEntry(), type: 'verifiable' as const };
    const errors = validateEntry(entry);
    expect(errors.filter(e => e.field === 'type')).toHaveLength(0);
  });

  it('accepts non-verifiable type', () => {
    const entry = { ...validEntry(), type: 'non-verifiable' as const };
    const errors = validateEntry(entry);
    expect(errors.filter(e => e.field === 'type')).toHaveLength(0);
  });

  // Category validation
  it('requires category', () => {
    const entry = { ...validEntry(), category: undefined };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'category', message: 'Category is required' });
  });

  it('rejects invalid category', () => {
    const entry = { ...validEntry(), category: 'cooking' as CPDEntry['category'] };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'category', message: 'Invalid category' });
  });

  it('accepts all valid categories', () => {
    const categories = ['ethics', 'technical', 'management', 'professional-skills', 'other'] as const;
    for (const category of categories) {
      const entry = { ...validEntry(), category };
      const errors = validateEntry(entry);
      expect(errors.filter(e => e.field === 'category')).toHaveLength(0);
    }
  });

  // Description validation
  it('requires description', () => {
    const entry = { ...validEntry(), description: undefined };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'description', message: 'Description is required' });
  });

  it('rejects empty description', () => {
    const entry = { ...validEntry(), description: '' };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'description', message: 'Description is required' });
  });

  it('rejects whitespace-only description', () => {
    const entry = { ...validEntry(), description: '   ' };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'description', message: 'Description is required' });
  });

  it('rejects description exceeding 500 characters', () => {
    const entry = { ...validEntry(), description: 'a'.repeat(501) };
    const errors = validateEntry(entry);
    expect(errors).toContainEqual({ field: 'description', message: 'Description cannot exceed 500 characters' });
  });

  it('accepts description at exactly 500 characters', () => {
    const entry = { ...validEntry(), description: 'a'.repeat(500) };
    const errors = validateEntry(entry);
    expect(errors.filter(e => e.field === 'description')).toHaveLength(0);
  });

  // Multiple errors
  it('returns multiple errors for multiple invalid fields', () => {
    const errors = validateEntry({});
    expect(errors.length).toBeGreaterThanOrEqual(5);
    const fields = errors.map(e => e.field);
    expect(fields).toContain('date');
    expect(fields).toContain('hours');
    expect(fields).toContain('type');
    expect(fields).toContain('category');
    expect(fields).toContain('description');
  });
});

describe('validateSettings', () => {
  it('returns no errors for valid settings with null date', () => {
    const errors = validateSettings({ membershipStartDate: null, nonVerifiableCap: 60 });
    expect(errors).toHaveLength(0);
  });

  it('returns no errors for valid settings with date', () => {
    const errors = validateSettings({ membershipStartDate: '2024-06-15', nonVerifiableCap: 60 });
    expect(errors).toHaveLength(0);
  });

  it('rejects invalid date format', () => {
    const errors = validateSettings({ membershipStartDate: '15/06/2024' });
    expect(errors).toContainEqual({ field: 'membershipStartDate', message: 'Date must be in YYYY-MM-DD format' });
  });

  it('allows undefined fields (partial validation)', () => {
    const errors = validateSettings({});
    expect(errors).toHaveLength(0);
  });

  it('rejects negative nonVerifiableCap', () => {
    const errors = validateSettings({ nonVerifiableCap: -1 });
    expect(errors).toContainEqual({
      field: 'nonVerifiableCap',
      message: 'Non-verifiable cap must be a non-negative number',
    });
  });

  it('rejects nonVerifiableCap exceeding 120', () => {
    const errors = validateSettings({ nonVerifiableCap: 121 });
    expect(errors).toContainEqual({
      field: 'nonVerifiableCap',
      message: 'Non-verifiable cap cannot exceed 120',
    });
  });

  it('accepts nonVerifiableCap at boundaries (0 and 120)', () => {
    expect(validateSettings({ nonVerifiableCap: 0 })).toHaveLength(0);
    expect(validateSettings({ nonVerifiableCap: 120 })).toHaveLength(0);
  });

  it('rejects non-number nonVerifiableCap', () => {
    const errors = validateSettings({ nonVerifiableCap: 'sixty' as unknown as number });
    expect(errors).toContainEqual({
      field: 'nonVerifiableCap',
      message: 'Non-verifiable cap must be a non-negative number',
    });
  });
});

describe('validateEntries', () => {
  it('returns empty array for non-array input', () => {
    expect(validateEntries(null)).toEqual([]);
    expect(validateEntries(undefined)).toEqual([]);
    expect(validateEntries('hello')).toEqual([]);
    expect(validateEntries(42)).toEqual([]);
    expect(validateEntries({})).toEqual([]);
  });

  it('returns empty array for empty array input', () => {
    expect(validateEntries([])).toEqual([]);
  });

  it('filters out invalid entries', () => {
    const data = [
      { id: '1', date: '2024-06-15', hours: 5, type: 'verifiable', category: 'technical', description: 'Valid', createdAt: '2024-01-01T00:00:00Z' },
      { id: 2, date: '2024-06-15', hours: 5, type: 'verifiable', category: 'technical', description: 'Bad ID', createdAt: '2024-01-01T00:00:00Z' },
      null,
      'not an object',
    ];
    const result = validateEntries(data);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('validates all required fields exist with correct types', () => {
    const validData = [
      { id: '1', date: '2024-06-15', hours: 5, type: 'verifiable', category: 'technical', description: 'Valid', createdAt: '2024-01-01T00:00:00Z' },
    ];
    expect(validateEntries(validData)).toHaveLength(1);
  });

  it('rejects entries with missing fields', () => {
    const missingHours = [
      { id: '1', date: '2024-06-15', type: 'verifiable', category: 'technical', description: 'Missing hours', createdAt: '2024-01-01T00:00:00Z' },
    ];
    expect(validateEntries(missingHours)).toHaveLength(0);
  });

  it('rejects entries with wrong type values', () => {
    const badType = [
      { id: '1', date: '2024-06-15', hours: 5, type: 'informal', category: 'technical', description: 'Bad type', createdAt: '2024-01-01T00:00:00Z' },
    ];
    expect(validateEntries(badType)).toHaveLength(0);
  });

  it('accepts non-verifiable type entries', () => {
    const nvEntry = [
      { id: '1', date: '2024-06-15', hours: 5, type: 'non-verifiable', category: 'ethics', description: 'NV entry', createdAt: '2024-01-01T00:00:00Z' },
    ];
    expect(validateEntries(nvEntry)).toHaveLength(1);
  });
});
