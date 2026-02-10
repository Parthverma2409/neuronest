import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '@/constants/colors';

export type TextSizeOption = 'normal' | 'large' | 'extra-large';
export type ThemeOption = 'light' | 'dark' | 'sepia';
export type ReadingPaceOption = 'slow' | 'normal' | 'fast';
export type LearningModeOption = 'read' | 'listen' | 'both';

export interface UserPreferences {
  textSize: TextSizeOption;
  highContrast: boolean;
  theme: ThemeOption;
  reduceMotion: boolean;
  textToSpeech: boolean;
  readingPace: ReadingPaceOption;
  learningMode: LearningModeOption;
  onboardingComplete: boolean;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  textSize: 'large',
  highContrast: false,
  theme: 'light',
  reduceMotion: false,
  textToSpeech: false,
  readingPace: 'normal',
  learningMode: 'read',
  onboardingComplete: false,
};

const STORAGE_KEY = '@neuronest_preferences';

interface PreferencesContextValue {
  preferences: UserPreferences;
  updatePreference: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
  resetPreferences: () => void;
  colors: typeof Colors.light;
  scaleFontSize: (baseSize: number) => number;
  isLoading: boolean;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPreferences({ ...DEFAULT_PREFERENCES, ...parsed });
      }
    } catch (e) {
      console.error('Failed to load preferences:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const savePreferences = async (prefs: UserPreferences) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.error('Failed to save preferences:', e);
    }
  };

  const updatePreference = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    setPreferences(prev => {
      const updated = { ...prev, [key]: value };
      savePreferences(updated);
      return updated;
    });
  };

  const resetPreferences = () => {
    const reset = { ...DEFAULT_PREFERENCES, onboardingComplete: preferences.onboardingComplete };
    setPreferences(reset);
    savePreferences(reset);
  };

  const colors = useMemo(() => {
    if (preferences.highContrast) return Colors.highContrast;
    switch (preferences.theme) {
      case 'dark': return Colors.dark;
      case 'sepia': return Colors.sepia;
      default: return Colors.light;
    }
  }, [preferences.theme, preferences.highContrast]);

  const scaleFontSize = (baseSize: number): number => {
    switch (preferences.textSize) {
      case 'extra-large': return baseSize * 1.4;
      case 'large': return baseSize * 1.2;
      default: return baseSize;
    }
  };

  const value = useMemo(() => ({
    preferences,
    updatePreference,
    resetPreferences,
    colors,
    scaleFontSize,
    isLoading,
  }), [preferences, colors, isLoading]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
