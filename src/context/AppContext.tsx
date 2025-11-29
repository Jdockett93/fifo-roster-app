import { DocItem } from '../models/roster';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, RosterConfig, EarningsConfig, AppSettings } from '../models/roster';
import { loadState, saveState } from '../storage/storage';
import { generateShifts } from '../logic/rosterGenerator';
import { configureNotifications } from '../notifications/notifications';

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  notificationsEnabled: true,
};

const EMPTY_STATE: AppState = {
  rosterConfig: null,
  shifts: [],
  earningsConfig: null,
  settings: DEFAULT_SETTINGS,
  docs: [],
};

interface AppContextValue extends AppState {
  setRosterConfig: (config: RosterConfig) => void;
  setEarningsConfig: (config: EarningsConfig) => void;
  setSettings: (settings: Partial<AppSettings>) => void;
  addDoc: (doc: DocItem) => void;
  removeDoc: (id: string) => void;
  setDocs: (docs: DocItem[]) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(EMPTY_STATE);

  // Load from storage on startup
  useEffect(() => {
    (async () => {
      await configureNotifications();
      const saved = await loadState();
      if (saved) setState(saved);
    })();
  }, []);

  // Auto-save state to storage on change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const setRosterConfig = (config: RosterConfig) => {
    const shifts = generateShifts(config);

    setState(prev => ({
      ...prev,
      rosterConfig: config,
      shifts,
    }));
  };

  const setEarningsConfig = (config: EarningsConfig) => {
    setState(prev => ({ ...prev, earningsConfig: config }));
  };

  const setSettings = (settings: Partial<AppSettings>) => {
    setState(prev => ({ ...prev, settings: { ...prev.settings, ...settings } }));
  };

  const addDoc = (doc: DocItem) => {
    setState(prev => ({ ...prev, docs: [...prev.docs, doc] }));
  };

  const removeDoc = (id: string) => {
    setState(prev => ({ ...prev, docs: prev.docs.filter(d => d.id !== id) }));
  };

  const setDocs = (docs: DocItem[]) => {
    setState(prev => ({ ...prev, docs }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setRosterConfig,
        setEarningsConfig,
        setSettings,
        addDoc,
        removeDoc,
        setDocs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
