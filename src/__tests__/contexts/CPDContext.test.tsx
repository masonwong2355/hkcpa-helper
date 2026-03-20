import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { CPDProvider, useCPDContext } from '@/contexts/CPDContext';
import { DEFAULT_SETTINGS } from '@/lib/types';
import { STORAGE_KEYS } from '@/lib/constants';

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <CPDProvider>{children}</CPDProvider>;
  };
}

describe('CPDContext', () => {
  describe('CPDProvider', () => {
    it('should provide initial state with empty entries and default settings', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      expect(result.current.state.entries).toEqual([]);
      expect(result.current.state.settings).toEqual(DEFAULT_SETTINGS);
    });

    it('should load data from localStorage on mount', () => {
      const storedEntries = [
        {
          id: 'existing-1',
          date: '2024-06-15',
          hours: 5,
          type: 'verifiable' as const,
          category: 'ethics' as const,
          description: 'Ethics course',
          createdAt: '2024-06-15T10:00:00.000Z',
        },
      ];
      const storedSettings = {
        ...DEFAULT_SETTINGS,
        nonVerifiableCap: 50,
      };

      localStorage.setItem(
        STORAGE_KEYS.ENTRIES,
        JSON.stringify(storedEntries)
      );
      localStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify(storedSettings)
      );

      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      // After loading, entries and settings should reflect stored data
      expect(result.current.state.isLoaded).toBe(true);
      expect(result.current.state.entries).toHaveLength(1);
      expect(result.current.state.entries[0].id).toBe('existing-1');
      expect(result.current.state.settings.nonVerifiableCap).toBe(50);
    });

    it('should set isLoaded to true after initialization', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      expect(result.current.state.isLoaded).toBe(true);
    });
  });

  describe('useCPDContext outside provider', () => {
    it('should throw error when used outside CPDProvider', () => {
      expect(() => {
        renderHook(() => useCPDContext());
      }).toThrow('useCPDContext must be used within a CPDProvider');
    });
  });

  describe('dispatch actions', () => {
    it('should handle ADD_ENTRY action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const newEntry = {
        id: 'new-1',
        date: '2024-07-01',
        hours: 3,
        type: 'verifiable' as const,
        category: 'technical' as const,
        description: 'Tech workshop',
        createdAt: '2024-07-01T10:00:00.000Z',
      };

      act(() => {
        result.current.dispatch({ type: 'ADD_ENTRY', entry: newEntry });
      });

      expect(result.current.state.entries).toHaveLength(1);
      expect(result.current.state.entries[0]).toEqual(newEntry);
    });

    it('should handle UPDATE_ENTRY action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const entry = {
        id: 'entry-1',
        date: '2024-07-01',
        hours: 3,
        type: 'verifiable' as const,
        category: 'technical' as const,
        description: 'Original',
        createdAt: '2024-07-01T10:00:00.000Z',
      };

      act(() => {
        result.current.dispatch({ type: 'ADD_ENTRY', entry });
      });

      const updatedEntry = { ...entry, description: 'Updated description' };
      act(() => {
        result.current.dispatch({
          type: 'UPDATE_ENTRY',
          entry: updatedEntry,
        });
      });

      expect(result.current.state.entries).toHaveLength(1);
      expect(result.current.state.entries[0].description).toBe(
        'Updated description'
      );
    });

    it('should handle DELETE_ENTRY action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const entry = {
        id: 'entry-to-delete',
        date: '2024-07-01',
        hours: 3,
        type: 'verifiable' as const,
        category: 'technical' as const,
        description: 'Will be deleted',
        createdAt: '2024-07-01T10:00:00.000Z',
      };

      act(() => {
        result.current.dispatch({ type: 'ADD_ENTRY', entry });
      });

      expect(result.current.state.entries).toHaveLength(1);

      act(() => {
        result.current.dispatch({
          type: 'DELETE_ENTRY',
          id: 'entry-to-delete',
        });
      });

      expect(result.current.state.entries).toHaveLength(0);
    });

    it('should handle SET_ENTRIES action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const entries = [
        {
          id: 'bulk-1',
          date: '2024-07-01',
          hours: 3,
          type: 'verifiable' as const,
          category: 'ethics' as const,
          description: 'Entry 1',
          createdAt: '2024-07-01T10:00:00.000Z',
        },
        {
          id: 'bulk-2',
          date: '2024-08-01',
          hours: 5,
          type: 'non-verifiable' as const,
          category: 'other' as const,
          description: 'Entry 2',
          createdAt: '2024-08-01T10:00:00.000Z',
        },
      ];

      act(() => {
        result.current.dispatch({ type: 'SET_ENTRIES', entries });
      });

      expect(result.current.state.entries).toHaveLength(2);
      expect(result.current.state.entries).toEqual(entries);
    });

    it('should handle UPDATE_SETTINGS action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const newSettings = {
        ...DEFAULT_SETTINGS,
        nonVerifiableCap: 40,
        memberType: 'practising' as const,
      };

      act(() => {
        result.current.dispatch({
          type: 'UPDATE_SETTINGS',
          settings: newSettings,
        });
      });

      expect(result.current.state.settings.nonVerifiableCap).toBe(40);
      expect(result.current.state.settings.memberType).toBe('practising');
    });

    it('should handle CLEAR_ALL action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      // Add some data first
      act(() => {
        result.current.dispatch({
          type: 'ADD_ENTRY',
          entry: {
            id: 'x',
            date: '2024-01-01',
            hours: 1,
            type: 'verifiable',
            category: 'ethics',
            description: 'test',
            createdAt: '2024-01-01T00:00:00.000Z',
          },
        });
        result.current.dispatch({
          type: 'UPDATE_SETTINGS',
          settings: { ...DEFAULT_SETTINGS, nonVerifiableCap: 99 },
        });
      });

      act(() => {
        result.current.dispatch({ type: 'CLEAR_ALL' });
      });

      expect(result.current.state.entries).toEqual([]);
      expect(result.current.state.settings).toEqual(DEFAULT_SETTINGS);
      expect(result.current.state.isLoaded).toBe(true);
    });

    it('should handle LOAD_DATA action', () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const entries = [
        {
          id: 'loaded-1',
          date: '2024-01-01',
          hours: 2,
          type: 'verifiable' as const,
          category: 'ethics' as const,
          description: 'Loaded entry',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      ];
      const settings = { ...DEFAULT_SETTINGS, nonVerifiableCap: 30 };

      act(() => {
        result.current.dispatch({
          type: 'LOAD_DATA',
          entries,
          settings,
        });
      });

      expect(result.current.state.entries).toEqual(entries);
      expect(result.current.state.settings.nonVerifiableCap).toBe(30);
      expect(result.current.state.isLoaded).toBe(true);
    });
  });

  describe('persistence to localStorage', () => {
    it('should persist entries to localStorage when entries change', async () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const entry = {
        id: 'persist-1',
        date: '2024-07-01',
        hours: 3,
        type: 'verifiable' as const,
        category: 'technical' as const,
        description: 'Persisted entry',
        createdAt: '2024-07-01T10:00:00.000Z',
      };

      act(() => {
        result.current.dispatch({ type: 'ADD_ENTRY', entry });
      });

      // Wait for the useEffect to fire
      await vi.waitFor(() => {
        const stored = localStorage.getItem(STORAGE_KEYS.ENTRIES);
        expect(stored).not.toBeNull();
        const parsed = JSON.parse(stored!);
        expect(parsed).toHaveLength(1);
        expect(parsed[0].id).toBe('persist-1');
      });
    });

    it('should persist settings to localStorage when settings change', async () => {
      const { result } = renderHook(() => useCPDContext(), {
        wrapper: createWrapper(),
      });

      const newSettings = { ...DEFAULT_SETTINGS, nonVerifiableCap: 45 };

      act(() => {
        result.current.dispatch({
          type: 'UPDATE_SETTINGS',
          settings: newSettings,
        });
      });

      await vi.waitFor(() => {
        const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        expect(stored).not.toBeNull();
        const parsed = JSON.parse(stored!);
        expect(parsed.nonVerifiableCap).toBe(45);
      });
    });
  });
});
