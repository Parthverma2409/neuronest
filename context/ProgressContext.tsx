import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LessonProgress {
  moduleId: string;
  lessonId: string;
  completed: boolean;
  currentStep: number;
  completedAt?: string;
}

interface ProgressContextValue {
  progress: LessonProgress[];
  markStepComplete: (moduleId: string, lessonId: string, step: number) => void;
  markLessonComplete: (moduleId: string, lessonId: string) => void;
  getLessonProgress: (moduleId: string, lessonId: string) => LessonProgress | undefined;
  getModuleProgress: (moduleId: string) => number;
  getTotalProgress: () => number;
  isLoading: boolean;
}

const PROGRESS_KEY = '@neuronest_progress';
const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(PROGRESS_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load progress:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const saveProgress = async (data: LessonProgress[]) => {
    try {
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  };

  const markStepComplete = (moduleId: string, lessonId: string, step: number) => {
    setProgress(prev => {
      const existing = prev.find(p => p.moduleId === moduleId && p.lessonId === lessonId);
      let updated: LessonProgress[];
      if (existing) {
        updated = prev.map(p =>
          p.moduleId === moduleId && p.lessonId === lessonId
            ? { ...p, currentStep: Math.max(p.currentStep, step) }
            : p
        );
      } else {
        updated = [...prev, { moduleId, lessonId, completed: false, currentStep: step }];
      }
      saveProgress(updated);
      return updated;
    });
  };

  const markLessonComplete = (moduleId: string, lessonId: string) => {
    setProgress(prev => {
      const existing = prev.find(p => p.moduleId === moduleId && p.lessonId === lessonId);
      let updated: LessonProgress[];
      if (existing) {
        updated = prev.map(p =>
          p.moduleId === moduleId && p.lessonId === lessonId
            ? { ...p, completed: true, completedAt: new Date().toISOString() }
            : p
        );
      } else {
        updated = [...prev, { moduleId, lessonId, completed: true, currentStep: 0, completedAt: new Date().toISOString() }];
      }
      saveProgress(updated);
      return updated;
    });
  };

  const getLessonProgress = (moduleId: string, lessonId: string) => {
    return progress.find(p => p.moduleId === moduleId && p.lessonId === lessonId);
  };

  const getModuleProgress = (moduleId: string) => {
    const { modules } = require('@/data/lessons');
    const mod = modules.find((m: any) => m.id === moduleId);
    if (!mod) return 0;
    const total = mod.lessons.length;
    const completed = mod.lessons.filter((l: any) =>
      progress.some(p => p.moduleId === moduleId && p.lessonId === l.id && p.completed)
    ).length;
    return total > 0 ? completed / total : 0;
  };

  const getTotalProgress = () => {
    const { modules } = require('@/data/lessons');
    let total = 0;
    let completed = 0;
    modules.forEach((m: any) => {
      total += m.lessons.length;
      completed += m.lessons.filter((l: any) =>
        progress.some(p => p.moduleId === m.id && p.lessonId === l.id && p.completed)
      ).length;
    });
    return total > 0 ? completed / total : 0;
  };

  const value = useMemo(() => ({
    progress,
    markStepComplete,
    markLessonComplete,
    getLessonProgress,
    getModuleProgress,
    getTotalProgress,
    isLoading,
  }), [progress, isLoading]);

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
