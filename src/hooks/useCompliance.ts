'use client';

import { useMemo } from 'react';
import { CycleCompliance } from '@/lib/types';
import { useCPDContext } from '@/contexts/CPDContext';
import { calculateCycleCompliance } from '@/lib/compliance-engine';

interface UseComplianceReturn {
  readonly compliance: CycleCompliance | null;
  readonly isLoaded: boolean;
}

export function useCompliance(): UseComplianceReturn {
  const { state } = useCPDContext();

  const compliance = useMemo(() => {
    if (!state.isLoaded) return null;
    return calculateCycleCompliance(
      state.entries,
      state.settings.currentCycleStartYear,
      state.settings
    );
  }, [state.entries, state.settings, state.isLoaded]);

  return { compliance, isLoaded: state.isLoaded };
}
