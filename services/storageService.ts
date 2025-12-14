
import type { AnalysisResult } from '../types';

const HISTORY_KEY = 'wellness-analysis-history';

export const saveHistory = (history: AnalysisResult[]): void => {
  try {
    const historyJson = JSON.stringify(history);
    localStorage.setItem(HISTORY_KEY, historyJson);
  } catch (error) {
    console.error("Failed to save history to localStorage", error);
  }
};

export const loadHistory = (): AnalysisResult[] => {
  try {
    const historyJson = localStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Failed to load history from localStorage", error);
    // In case of parsing error, return an empty array to prevent app crash
    localStorage.removeItem(HISTORY_KEY);
    return [];
  }
};

export const clearHistory = (): void => {
    try {
        localStorage.removeItem(HISTORY_KEY);
    } catch (error) {
        console.error("Failed to clear history from localStorage", error);
    }
}
