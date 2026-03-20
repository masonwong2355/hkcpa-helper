'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CPDEntry, Settings, DEFAULT_SETTINGS } from '@/lib/types';
import { loadEntries, saveEntries, loadSettings, saveSettings } from '@/lib/storage';

interface CPDState {
  readonly entries: readonly CPDEntry[];
  readonly settings: Settings;
  readonly isLoaded: boolean;
}

type CPDAction =
  | { type: 'LOAD_DATA'; entries: readonly CPDEntry[]; settings: Settings }
  | { type: 'ADD_ENTRY'; entry: CPDEntry }
  | { type: 'UPDATE_ENTRY'; entry: CPDEntry }
  | { type: 'DELETE_ENTRY'; id: string }
  | { type: 'SET_ENTRIES'; entries: readonly CPDEntry[] }
  | { type: 'UPDATE_SETTINGS'; settings: Settings }
  | { type: 'CLEAR_ALL' };

const initialState: CPDState = {
  entries: [],
  settings: DEFAULT_SETTINGS,
  isLoaded: false,
};

function cpdReducer(state: CPDState, action: CPDAction): CPDState {
  switch (action.type) {
    case 'LOAD_DATA':
      return { entries: action.entries, settings: action.settings, isLoaded: true };
    case 'ADD_ENTRY':
      return { ...state, entries: [...state.entries, action.entry] };
    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map(e => (e.id === action.entry.id ? action.entry : e)),
      };
    case 'DELETE_ENTRY':
      return { ...state, entries: state.entries.filter(e => e.id !== action.id) };
    case 'SET_ENTRIES':
      return { ...state, entries: action.entries };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: action.settings };
    case 'CLEAR_ALL':
      return { ...initialState, isLoaded: true };
    default:
      return state;
  }
}

interface CPDContextValue {
  readonly state: CPDState;
  readonly dispatch: React.Dispatch<CPDAction>;
}

const CPDContext = createContext<CPDContextValue | null>(null);

export function CPDProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cpdReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const entries = loadEntries();
    const settings = loadSettings();
    dispatch({ type: 'LOAD_DATA', entries, settings });
  }, []);

  // Persist entries to localStorage on change
  useEffect(() => {
    if (state.isLoaded) {
      saveEntries(state.entries);
    }
  }, [state.entries, state.isLoaded]);

  // Persist settings to localStorage on change
  useEffect(() => {
    if (state.isLoaded) {
      saveSettings(state.settings);
    }
  }, [state.settings, state.isLoaded]);

  return (
    <CPDContext.Provider value={{ state, dispatch }}>
      {children}
    </CPDContext.Provider>
  );
}

export function useCPDContext(): CPDContextValue {
  const context = useContext(CPDContext);
  if (!context) {
    throw new Error('useCPDContext must be used within a CPDProvider');
  }
  return context;
}
