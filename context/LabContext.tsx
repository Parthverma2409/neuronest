import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface FeatureExperiment {
  tried: boolean;
  rating: number;
  trialCount: number;
  lastTried?: string;
}

interface LabData {
  features: Record<string, FeatureExperiment>;
  firstTimeUser: boolean;
}

const DEFAULT_LAB_DATA: LabData = {
  features: {},
  firstTimeUser: true,
};

const LAB_KEY = '@neuronest_lab';

interface LabContextValue {
  labData: LabData;
  getFeatureData: (featureId: string) => FeatureExperiment;
  rateFeature: (featureId: string, rating: number) => void;
  markFeatureTried: (featureId: string) => void;
  dismissFirstTime: () => void;
  getTriedCount: () => number;
  getAverageRating: () => number;
  isLoading: boolean;
}

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [labData, setLabData] = useState<LabData>(DEFAULT_LAB_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLabData();
  }, []);

  const loadLabData = async () => {
    try {
      const stored = await AsyncStorage.getItem(LAB_KEY);
      if (stored) {
        setLabData({ ...DEFAULT_LAB_DATA, ...JSON.parse(stored) });
      }
    } catch (e) {
      console.error('Failed to load lab data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const saveLabData = async (data: LabData) => {
    try {
      await AsyncStorage.setItem(LAB_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save lab data:', e);
    }
  };

  const getFeatureData = (featureId: string): FeatureExperiment => {
    return labData.features[featureId] || { tried: false, rating: 0, trialCount: 0 };
  };

  const rateFeature = (featureId: string, rating: number) => {
    setLabData(prev => {
      const existing = prev.features[featureId] || { tried: true, rating: 0, trialCount: 0 };
      const updated = {
        ...prev,
        features: {
          ...prev.features,
          [featureId]: {
            ...existing,
            tried: true,
            rating,
            lastTried: new Date().toISOString(),
          },
        },
      };
      saveLabData(updated);
      return updated;
    });
  };

  const markFeatureTried = (featureId: string) => {
    setLabData(prev => {
      const existing = prev.features[featureId] || { tried: false, rating: 0, trialCount: 0 };
      const updated = {
        ...prev,
        features: {
          ...prev.features,
          [featureId]: {
            ...existing,
            tried: true,
            trialCount: existing.trialCount + 1,
            lastTried: new Date().toISOString(),
          },
        },
      };
      saveLabData(updated);
      return updated;
    });
  };

  const dismissFirstTime = () => {
    setLabData(prev => {
      const updated = { ...prev, firstTimeUser: false };
      saveLabData(updated);
      return updated;
    });
  };

  const getTriedCount = () => {
    return Object.values(labData.features).filter(f => f.tried).length;
  };

  const getAverageRating = () => {
    const rated = Object.values(labData.features).filter(f => f.rating > 0);
    if (rated.length === 0) return 0;
    return rated.reduce((sum, f) => sum + f.rating, 0) / rated.length;
  };

  const value = useMemo(() => ({
    labData,
    getFeatureData,
    rateFeature,
    markFeatureTried,
    dismissFirstTime,
    getTriedCount,
    getAverageRating,
    isLoading,
  }), [labData, isLoading]);

  return (
    <LabContext.Provider value={value}>
      {children}
    </LabContext.Provider>
  );
}

export function useLab() {
  const context = useContext(LabContext);
  if (!context) {
    throw new Error('useLab must be used within a LabProvider');
  }
  return context;
}
