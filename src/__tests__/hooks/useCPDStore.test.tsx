import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { useCPDStore } from '@/hooks/useCPDStore';
import { CPDProvider } from '@/contexts/CPDContext';

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <CPDProvider>{children}</CPDProvider>;
  };
}

describe('useCPDStore', () => {
  describe('addEntry', () => {
    it('should add a valid entry and return no errors', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Ethics training course',
        });
      });

      expect(errors!).toEqual([]);
      expect(result.current.entries).toHaveLength(1);
      expect(result.current.entries[0].date).toBe('2024-06-15');
      expect(result.current.entries[0].hours).toBe(5);
      expect(result.current.entries[0].type).toBe('verifiable');
      expect(result.current.entries[0].category).toBe('ethics');
      expect(result.current.entries[0].description).toBe(
        'Ethics training course'
      );
    });

    it('should generate a unique id for each new entry', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Entry 1',
        });
      });

      act(() => {
        result.current.addEntry({
          date: '2024-07-15',
          hours: 3,
          type: 'non-verifiable',
          category: 'other',
          description: 'Entry 2',
        });
      });

      expect(result.current.entries).toHaveLength(2);
      expect(result.current.entries[0].id).not.toBe(
        result.current.entries[1].id
      );
    });

    it('should set createdAt timestamp on new entry', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Test entry',
        });
      });

      expect(result.current.entries[0].createdAt).toBeDefined();
      // Should be a valid ISO date string
      expect(
        new Date(result.current.entries[0].createdAt).toISOString()
      ).toBe(result.current.entries[0].createdAt);
    });

    it('should return validation errors for invalid entry and not add it', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.addEntry({
          date: 'not-a-date',
          hours: -1,
          type: 'verifiable',
          category: 'ethics',
          description: '',
        });
      });

      expect(errors!.length).toBeGreaterThan(0);
      expect(result.current.entries).toHaveLength(0);
    });

    it('should return validation errors for hours exceeding max', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.addEntry({
          date: '2024-06-15',
          hours: 25,
          type: 'verifiable',
          category: 'ethics',
          description: 'Too many hours',
        });
      });

      expect(errors!.some(e => e.field === 'hours')).toBe(true);
      expect(result.current.entries).toHaveLength(0);
    });
  });

  describe('updateEntry', () => {
    it('should update an existing entry and return no errors', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Original description',
        });
      });

      const entryId = result.current.entries[0].id;

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.updateEntry(entryId, {
          date: '2024-06-16',
          hours: 8,
          type: 'non-verifiable',
          category: 'technical',
          description: 'Updated description',
        });
      });

      expect(errors!).toEqual([]);
      expect(result.current.entries).toHaveLength(1);
      expect(result.current.entries[0].date).toBe('2024-06-16');
      expect(result.current.entries[0].hours).toBe(8);
      expect(result.current.entries[0].description).toBe(
        'Updated description'
      );
    });

    it('should preserve the original id and createdAt when updating', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Original',
        });
      });

      const originalId = result.current.entries[0].id;
      const originalCreatedAt = result.current.entries[0].createdAt;

      act(() => {
        result.current.updateEntry(originalId, {
          date: '2024-07-01',
          hours: 3,
          type: 'non-verifiable',
          category: 'other',
          description: 'Updated',
        });
      });

      expect(result.current.entries[0].id).toBe(originalId);
      expect(result.current.entries[0].createdAt).toBe(originalCreatedAt);
    });

    it('should return error when entry ID is not found', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.updateEntry('non-existent-id', {
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Test',
        });
      });

      expect(errors!).toHaveLength(1);
      expect(errors![0].field).toBe('id');
      expect(errors![0].message).toBe('Entry not found');
    });

    it('should return validation errors for invalid update data', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Original',
        });
      });

      const entryId = result.current.entries[0].id;

      let errors: readonly { field: string; message: string }[];
      act(() => {
        errors = result.current.updateEntry(entryId, {
          date: 'bad-date',
          hours: -1,
          type: 'verifiable',
          category: 'ethics',
          description: '',
        });
      });

      expect(errors!.length).toBeGreaterThan(0);
      // Original entry should remain unchanged
      expect(result.current.entries[0].description).toBe('Original');
    });
  });

  describe('deleteEntry', () => {
    it('should remove the entry with the given id', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Entry to keep',
        });
        result.current.addEntry({
          date: '2024-07-15',
          hours: 3,
          type: 'non-verifiable',
          category: 'other',
          description: 'Entry to delete',
        });
      });

      const idToDelete = result.current.entries[1].id;

      act(() => {
        result.current.deleteEntry(idToDelete);
      });

      expect(result.current.entries).toHaveLength(1);
      expect(result.current.entries[0].description).toBe('Entry to keep');
    });

    it('should be no-op when deleting non-existent id', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Only entry',
        });
      });

      act(() => {
        result.current.deleteEntry('non-existent');
      });

      expect(result.current.entries).toHaveLength(1);
    });
  });

  describe('setEntries', () => {
    it('should replace all entries with the provided array', () => {
      const { result } = renderHook(() => useCPDStore(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.addEntry({
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable',
          category: 'ethics',
          description: 'Will be replaced',
        });
      });

      const newEntries = [
        {
          id: 'imported-1',
          date: '2024-01-01',
          hours: 10,
          type: 'verifiable' as const,
          category: 'technical' as const,
          description: 'Imported entry',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      ];

      act(() => {
        result.current.setEntries(newEntries);
      });

      expect(result.current.entries).toHaveLength(1);
      expect(result.current.entries[0].id).toBe('imported-1');
    });
  });
});
