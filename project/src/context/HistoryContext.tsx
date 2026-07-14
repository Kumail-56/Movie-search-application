import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { getHistory, addToHistory, type HistoryItem } from '../utils/storage';

interface HistoryContextValue {
  history: HistoryItem[];
  addViewed: (movie: HistoryItem) => void;
}

const HistoryContext = createContext<HistoryContextValue | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<HistoryItem[]>(() => getHistory());

  const addViewed = useCallback((movie: HistoryItem) => {
    addToHistory(movie);
    setHistory(getHistory());
  }, []);

  return (
    <HistoryContext.Provider value={{ history, addViewed }}>{children}</HistoryContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used within HistoryProvider');
  return ctx;
}
