import { CPDEntry, CPDCategory, Settings } from './types';
import { MAX_HOURS_PER_ENTRY, MAX_DESCRIPTION_LENGTH } from './constants';

export interface ValidationError {
  readonly field: string;
  readonly message: string;
}

export function validateEntry(entry: Partial<CPDEntry>): readonly ValidationError[] {
  const errors: ValidationError[] = [];

  if (!entry.date) {
    errors.push({ field: 'date', message: 'Date is required' });
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
    errors.push({ field: 'date', message: 'Date must be in YYYY-MM-DD format' });
  } else {
    const parsed = new Date(entry.date);
    if (isNaN(parsed.getTime())) {
      errors.push({ field: 'date', message: 'Invalid date' });
    }
  }

  if (entry.hours === undefined || entry.hours === null) {
    errors.push({ field: 'hours', message: 'Hours are required' });
  } else if (typeof entry.hours !== 'number' || entry.hours <= 0) {
    errors.push({ field: 'hours', message: 'Hours must be a positive number' });
  } else if (entry.hours > MAX_HOURS_PER_ENTRY) {
    errors.push({ field: 'hours', message: `Hours cannot exceed ${MAX_HOURS_PER_ENTRY}` });
  }

  if (!entry.type) {
    errors.push({ field: 'type', message: 'Type is required' });
  } else if (entry.type !== 'verifiable' && entry.type !== 'non-verifiable') {
    errors.push({ field: 'type', message: 'Type must be verifiable or non-verifiable' });
  }

  if (!entry.category) {
    errors.push({ field: 'category', message: 'Category is required' });
  } else {
    const validCategories: CPDCategory[] = ['ethics', 'technical', 'management', 'professional-skills', 'other'];
    if (!validCategories.includes(entry.category)) {
      errors.push({ field: 'category', message: 'Invalid category' });
    }
  }

  if (entry.description && entry.description.length > MAX_DESCRIPTION_LENGTH) {
    errors.push({ field: 'description', message: `Description cannot exceed ${MAX_DESCRIPTION_LENGTH} characters` });
  }

  return errors;
}

export function validateSettings(settings: Partial<Settings>): readonly ValidationError[] {
  const errors: ValidationError[] = [];

  if (settings.membershipStartDate !== null && settings.membershipStartDate !== undefined) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(settings.membershipStartDate)) {
      errors.push({ field: 'membershipStartDate', message: 'Date must be in YYYY-MM-DD format' });
    }
  }

  if (settings.nonVerifiableCap !== undefined) {
    if (typeof settings.nonVerifiableCap !== 'number' || settings.nonVerifiableCap < 0) {
      errors.push({ field: 'nonVerifiableCap', message: 'Non-verifiable cap must be a non-negative number' });
    } else if (settings.nonVerifiableCap > 120) {
      errors.push({ field: 'nonVerifiableCap', message: 'Non-verifiable cap cannot exceed 120' });
    }
  }

  return errors;
}

export function validateEntries(data: unknown): readonly CPDEntry[] {
  if (!Array.isArray(data)) return [];
  return data.filter((item): item is CPDEntry => {
    if (typeof item !== 'object' || item === null) return false;
    const e = item as Record<string, unknown>;
    return (
      typeof e.id === 'string' &&
      typeof e.date === 'string' &&
      typeof e.hours === 'number' &&
      (e.type === 'verifiable' || e.type === 'non-verifiable') &&
      typeof e.category === 'string' &&
      typeof e.description === 'string' &&
      typeof e.createdAt === 'string'
    );
  });
}
