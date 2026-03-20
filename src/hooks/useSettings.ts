'use client';

import { useCallback } from 'react';
import { CPDEntry, Settings } from '@/lib/types';
import { useCPDContext } from '@/contexts/CPDContext';
import { clearAllData, exportData, importData } from '@/lib/storage';

interface UseSettingsReturn {
  readonly settings: Settings;
  readonly updateSettings: (updates: Partial<Settings>) => void;
  readonly exportAllData: () => string;
  readonly importAllData: (json: string) => void;
  readonly importParsedData: (entries: readonly CPDEntry[], settings: Settings) => void;
  readonly clearAll: () => void;
}

export function useSettings(): UseSettingsReturn {
  const { state, dispatch } = useCPDContext();

  const updateSettings = useCallback(
    (updates: Partial<Settings>) => {
      const newSettings: Settings = { ...state.settings, ...updates };
      dispatch({ type: 'UPDATE_SETTINGS', settings: newSettings });
    },
    [dispatch, state.settings]
  );

  const exportAllData = useCallback(() => {
    return exportData();
  }, []);

  const importAllData = useCallback(
    (json: string) => {
      const { entries, settings } = importData(json);
      dispatch({ type: 'LOAD_DATA', entries, settings });
    },
    [dispatch]
  );

  const importParsedData = useCallback(
    (entries: readonly CPDEntry[], settings: Settings) => {
      dispatch({ type: 'LOAD_DATA', entries, settings });
    },
    [dispatch]
  );

  const clearAll = useCallback(() => {
    clearAllData();
    dispatch({ type: 'CLEAR_ALL' });
  }, [dispatch]);

  return {
    settings: state.settings,
    updateSettings,
    exportAllData,
    importAllData,
    importParsedData,
    clearAll,
  };
}
