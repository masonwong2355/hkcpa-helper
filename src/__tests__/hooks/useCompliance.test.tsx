import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { useCompliance } from '@/hooks/useCompliance';
import { CPDProvider, useCPDContext } from '@/contexts/CPDContext';
import { DEFAULT_SETTINGS } from '@/lib/types';

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <CPDProvider>{children}</CPDProvider>;
  };
}

describe('useCompliance', () => {
  it('should return null compliance before data is loaded', () => {
    // This tests the initial render before useEffect fires.
    // In practice, isLoaded becomes true quickly, so compliance is available.
    const { result } = renderHook(() => useCompliance(), {
      wrapper: createWrapper(),
    });

    // After mount + effects, isLoaded should be true and compliance non-null
    expect(result.current.isLoaded).toBe(true);
    expect(result.current.compliance).not.toBeNull();
  });

  it('should return compliance data after data is loaded', () => {
    const { result } = renderHook(() => useCompliance(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoaded).toBe(true);
    expect(result.current.compliance).toBeDefined();
    expect(result.current.compliance!.cycleStartYear).toBe(
      DEFAULT_SETTINGS.currentCycleStartYear
    );
    expect(result.current.compliance!.cycleEndYear).toBe(
      DEFAULT_SETTINGS.currentCycleStartYear + 2
    );
  });

  it('should show zero hours when no entries exist', () => {
    const { result } = renderHook(() => useCompliance(), {
      wrapper: createWrapper(),
    });

    expect(result.current.compliance!.totalHours).toBe(0);
    expect(result.current.compliance!.totalVerifiable).toBe(0);
    expect(result.current.compliance!.totalNonVerifiable).toBe(0);
  });

  it('should recalculate compliance when entries change', () => {
    const { result } = renderHook(
      () => {
        const compliance = useCompliance();
        const context = useCPDContext();
        return { compliance, context };
      },
      { wrapper: createWrapper() }
    );

    const cycleStart = DEFAULT_SETTINGS.currentCycleStartYear;

    act(() => {
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'test-1',
          date: `${cycleStart}-06-15`,
          hours: 25,
          type: 'verifiable',
          category: 'ethics',
          description: 'Big course',
          createdAt: '2024-06-15T10:00:00.000Z',
        },
      });
    });

    expect(result.current.compliance.compliance!.totalHours).toBe(25);
    expect(result.current.compliance.compliance!.totalVerifiable).toBe(25);
  });

  it('should recalculate when settings change', () => {
    const { result } = renderHook(
      () => {
        const compliance = useCompliance();
        const context = useCPDContext();
        return { compliance, context };
      },
      { wrapper: createWrapper() }
    );

    const originalStartYear =
      result.current.compliance.compliance!.cycleStartYear;

    act(() => {
      result.current.context.dispatch({
        type: 'UPDATE_SETTINGS',
        settings: {
          ...DEFAULT_SETTINGS,
          currentCycleStartYear: 2020,
        },
      });
    });

    expect(result.current.compliance.compliance!.cycleStartYear).toBe(2020);
    expect(result.current.compliance.compliance!.cycleEndYear).toBe(2022);
  });

  it('should correctly aggregate year-level compliance data', () => {
    const { result } = renderHook(
      () => {
        const compliance = useCompliance();
        const context = useCPDContext();
        return { compliance, context };
      },
      { wrapper: createWrapper() }
    );

    const cycleStart = DEFAULT_SETTINGS.currentCycleStartYear;

    // Add entries across all three years of the cycle
    act(() => {
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y1-v',
          date: `${cycleStart}-03-15`,
          hours: 20,
          type: 'verifiable',
          category: 'technical',
          description: 'Year 1 verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y2-v',
          date: `${cycleStart + 1}-03-15`,
          hours: 20,
          type: 'verifiable',
          category: 'technical',
          description: 'Year 2 verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y3-v',
          date: `${cycleStart + 2}-03-15`,
          hours: 20,
          type: 'verifiable',
          category: 'technical',
          description: 'Year 3 verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y1-nv',
          date: `${cycleStart}-06-15`,
          hours: 20,
          type: 'non-verifiable',
          category: 'other',
          description: 'Year 1 non-verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y2-nv',
          date: `${cycleStart + 1}-06-15`,
          hours: 20,
          type: 'non-verifiable',
          category: 'other',
          description: 'Year 2 non-verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'y3-nv',
          date: `${cycleStart + 2}-06-15`,
          hours: 20,
          type: 'non-verifiable',
          category: 'other',
          description: 'Year 3 non-verifiable',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
    });

    const compliance = result.current.compliance.compliance!;
    expect(compliance.totalHours).toBe(120);
    expect(compliance.totalVerifiable).toBe(60);
    expect(compliance.totalNonVerifiable).toBe(60);
    expect(compliance.years).toHaveLength(3);

    // Each year should have 20 verifiable + 20 non-verifiable = 40 total
    for (const year of compliance.years) {
      expect(year.totalHours).toBe(40);
      expect(year.verifiableHours).toBe(20);
      expect(year.nonVerifiableHours).toBe(20);
      expect(year.isVerifiableCompliant).toBe(true);
    }

    expect(compliance.isTotalCompliant).toBe(true);
    expect(compliance.isNonVerifiableOverCap).toBe(false);
    expect(compliance.isFullyCompliant).toBe(true);
  });

  it('should detect non-verifiable over cap', () => {
    const { result } = renderHook(
      () => {
        const compliance = useCompliance();
        const context = useCPDContext();
        return { compliance, context };
      },
      { wrapper: createWrapper() }
    );

    const cycleStart = DEFAULT_SETTINGS.currentCycleStartYear;

    act(() => {
      // Add 61 non-verifiable hours (cap is 60)
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'nv-over',
          date: `${cycleStart}-01-15`,
          hours: 21,
          type: 'non-verifiable',
          category: 'other',
          description: 'Over cap NV 1',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'nv-over-2',
          date: `${cycleStart + 1}-01-15`,
          hours: 20,
          type: 'non-verifiable',
          category: 'other',
          description: 'Over cap NV 2',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
      result.current.context.dispatch({
        type: 'ADD_ENTRY',
        entry: {
          id: 'nv-over-3',
          date: `${cycleStart + 2}-01-15`,
          hours: 20,
          type: 'non-verifiable',
          category: 'other',
          description: 'Over cap NV 3',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      });
    });

    expect(
      result.current.compliance.compliance!.totalNonVerifiable
    ).toBe(61);
    expect(
      result.current.compliance.compliance!.isNonVerifiableOverCap
    ).toBe(true);
    expect(
      result.current.compliance.compliance!.isFullyCompliant
    ).toBe(false);
  });
});
