'use client';

import { useCallback } from 'react';
import { CPDEntry, CPDCategory } from '@/lib/types';
import { useCPDContext } from '@/contexts/CPDContext';
import { validateEntry, ValidationError } from '@/lib/validators';

interface NewEntryInput {
  readonly date: string;
  readonly hours: number;
  readonly type: 'verifiable' | 'non-verifiable';
  readonly category: CPDCategory;
  readonly description: string;
}

interface UseCPDStoreReturn {
  readonly entries: readonly CPDEntry[];
  readonly addEntry: (input: NewEntryInput) => readonly ValidationError[];
  readonly updateEntry: (id: string, input: NewEntryInput) => readonly ValidationError[];
  readonly deleteEntry: (id: string) => void;
  readonly setEntries: (entries: readonly CPDEntry[]) => void;
}

export function useCPDStore(): UseCPDStoreReturn {
  const { state, dispatch } = useCPDContext();

  const addEntry = useCallback(
    (input: NewEntryInput): readonly ValidationError[] => {
      const entry: CPDEntry = {
        ...input,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      const errors = validateEntry(entry);
      if (errors.length > 0) return errors;
      dispatch({ type: 'ADD_ENTRY', entry });
      return [];
    },
    [dispatch]
  );

  const updateEntry = useCallback(
    (id: string, input: NewEntryInput): readonly ValidationError[] => {
      const existing = state.entries.find(e => e.id === id);
      if (!existing) return [{ field: 'id', message: 'Entry not found' }];

      const updated: CPDEntry = {
        ...input,
        id,
        createdAt: existing.createdAt,
      };
      const errors = validateEntry(updated);
      if (errors.length > 0) return errors;
      dispatch({ type: 'UPDATE_ENTRY', entry: updated });
      return [];
    },
    [dispatch, state.entries]
  );

  const deleteEntry = useCallback(
    (id: string) => {
      dispatch({ type: 'DELETE_ENTRY', id });
    },
    [dispatch]
  );

  const setEntries = useCallback(
    (entries: readonly CPDEntry[]) => {
      dispatch({ type: 'SET_ENTRIES', entries });
    },
    [dispatch]
  );

  return {
    entries: state.entries,
    addEntry,
    updateEntry,
    deleteEntry,
    setEntries,
  };
}
