import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { usePreferences } from '@/context/PreferencesContext';
import { useProgress } from '@/context/ProgressContext';
import { modules, LessonStep } from '@/data/lessons';

function IconRenderer({ step, size, color }: { step: LessonStep; size: number; color: string }) {
  switch (step.iconFamily) {
    case 'MaterialIcons':
      return <MaterialIcons name={step.iconName as any} size={size} color={color} />;
    case 'MaterialCommunityIcons':
      return <MaterialCommunityIcons name={step.iconName as any} size={size} color={color} />;
    default:
      return <Ionicons name={step.iconName as any} size={size} color={color} />;
  }
}

export default function LessonScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const insets = useSafeAreaInsets();
  const { colors, scaleFontSize, preferences } = usePreferences();
  const { markStepComplete, markLessonComplete, getLessonProgress } = useProgress();

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [interactionDone, setInteractionDone] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<boolean | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const mod = modules.find(m => m.id === moduleId);
  const lesson = mod?.lessons[currentLessonIndex];
  const step = lesson?.steps[currentStepIndex];
  const totalLessons = mod?.lessons.length || 0;

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  useEffect(() => {
    if (mod) {
      for (let i = 0; i < mod.lessons.length; i++) {
        const prog = getLessonProgress(mod.id, mod.lessons[i].id);
        if (!prog || !prog.completed) {
          setCurrentLessonIndex(i);
          setCurrentStepIndex(prog?.currentStep || 0);
          break;
        }
      }
    }
  }, []);

  const speakContent = useCallback(() => {
    if (!step || !preferences.textToSpeech) return;
    const rate = preferences.readingPace === 'slow' ? 0.75 : preferences.readingPace === 'fast' ? 1.15 : 0.95;
    Speech.speak(step.content, {
      rate,
      onStart: () => setIsSpeaking(true),
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
    });
  }, [step, preferences.textToSpeech, preferences.readingPace]);

  useEffect(() => {
    if (preferences.textToSpeech && (preferences.learningMode === 'listen' || preferences.learningMode === 'both')) {
      speakContent();
    }
    return () => { Speech.stop(); };
  }, [currentStepIndex, currentLessonIndex]);

  const handleNext = () => {
    Speech.stop();
    if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!lesson || !mod) return;

    markStepComplete(mod.id, lesson.id, currentStepIndex);

    if (currentStepIndex < lesson.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setInteractionDone(false);
      setQuizAnswer(null);
      setQuizCorrect(null);
    } else {
      markLessonComplete(mod.id, lesson.id);
      if (currentLessonIndex < totalLessons - 1) {
        setCurrentLessonIndex(currentLessonIndex + 1);
        setCurrentStepIndex(0);
        setInteractionDone(false);
        setQuizAnswer(null);
        setQuizCorrect(null);
      } else {
        router.back();
      }
    }
  };

  const handleBack = () => {
    Speech.stop();
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setInteractionDone(false);
      setQuizAnswer(null);
      setQuizCorrect(null);
    } else if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
      const prevLesson = mod?.lessons[currentLessonIndex - 1];
      setCurrentStepIndex(prevLesson ? prevLesson.steps.length - 1 : 0);
    } else {
      router.back();
    }
  };

  const handleInteraction = () => {
    if (!preferences.reduceMotion) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setInteractionDone(true);
  };

  const handleQuizAnswer = (index: number) => {
    if (quizAnswer !== null) return;
    setQuizAnswer(index);
    const correct = step?.quizOptions?.[index]?.correct || false;
    setQuizCorrect(correct);
    if (correct) {
      if (!preferences.reduceMotion) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      if (!preferences.reduceMotion) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  if (!mod || !lesson || !step) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[{ color: colors.text, fontSize: scaleFontSize(18), fontFamily: 'Inter_500Medium' }]}>
          No lessons available
        </Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={[{ color: colors.primary, fontSize: scaleFontSize(18), fontFamily: 'Inter_600SemiBold' }]}>
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const canProceed = step.type === 'interactive' ? interactionDone :
    step.type === 'quiz' ? (quizCorrect === true) : true;

  const isLastStepOfLastLesson = currentLessonIndex === totalLessons - 1 && currentStepIndex === lesson.steps.length - 1;

  return (
    <View style={[styles.container, {
      backgroundColor: colors.background,
      paddingTop: (insets.top || webTopInset) + 8,
      paddingBottom: (insets.bottom || webBottomInset) + 16,
    }]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleBack} style={styles.navBtn} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.lessonInfo}>
          <Text style={[styles.lessonTitle, {
            color: colors.text,
            fontSize: scaleFontSize(16),
            fontFamily: 'Inter_600SemiBold',
          }]} numberOfLines={1}>
            {lesson.title}
          </Text>
          <Text style={[styles.lessonCount, {
            color: colors.textMuted,
            fontSize: scaleFontSize(12),
            fontFamily: 'Inter_400Regular',
          }]}>
            Lesson {currentLessonIndex + 1} of {totalLessons}
          </Text>
        </View>
        {preferences.textToSpeech && (
          <TouchableOpacity
            onPress={isSpeaking ? () => Speech.stop() : speakContent}
            style={styles.navBtn}
            accessibilityLabel={isSpeaking ? 'Stop reading' : 'Read aloud'}
          >
            <Ionicons name={isSpeaking ? 'pause' : 'volume-high'} size={24} color={colors.primary} />
          </TouchableOpacity>
        )}
        {!preferences.textToSpeech && <View style={styles.navBtn} />}
      </View>

      <ScrollView style={styles.contentScroll} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={[styles.visualContainer, {
          backgroundColor: step.type === 'success' ? colors.success + '15' : colors.surface,
        }]}>
          <IconRenderer step={step} size={80} color={step.type === 'success' ? colors.success : colors.primary} />
        </View>

        <Text style={[styles.stepTitle, {
          color: colors.text,
          fontSize: scaleFontSize(24),
          fontFamily: 'Inter_700Bold',
        }]}>
          {step.title}
        </Text>

        <Text style={[styles.stepContent, {
          color: colors.textLight,
          fontSize: scaleFontSize(18),
          fontFamily: 'Inter_400Regular',
          lineHeight: scaleFontSize(18) * 1.7,
        }]}>
          {step.content}
        </Text>

        {step.type === 'interactive' && !interactionDone && (
          <TouchableOpacity
            style={[styles.interactiveBtn, { backgroundColor: colors.primary }]}
            onPress={handleInteraction}
            activeOpacity={0.8}
            accessibilityLabel={step.interactivePrompt}
          >
            <Ionicons name="hand-left-outline" size={28} color="#FFFFFF" />
            <Text style={[styles.interactiveBtnText, {
              fontSize: scaleFontSize(18),
              fontFamily: 'Inter_600SemiBold',
            }]}>
              {step.interactivePrompt || 'Try it!'}
            </Text>
          </TouchableOpacity>
        )}

        {step.type === 'interactive' && interactionDone && (
          <View style={[styles.feedbackContainer, { backgroundColor: colors.success + '15' }]}>
            <Ionicons name="checkmark-circle" size={32} color={colors.success} />
            <Text style={[styles.feedbackText, {
              color: colors.success,
              fontSize: scaleFontSize(18),
              fontFamily: 'Inter_600SemiBold',
            }]}>
              Great job! You did it!
            </Text>
          </View>
        )}

        {step.type === 'quiz' && step.quizOptions && (
          <View style={styles.quizContainer}>
            {step.quizOptions.map((option, i) => {
              const isSelected = quizAnswer === i;
              const showCorrect = quizAnswer !== null && option.correct;
              const showWrong = isSelected && !option.correct;

              return (
                <TouchableOpacity
                  key={i}
                  style={[styles.quizOption, {
                    backgroundColor: showCorrect ? colors.success + '15' : showWrong ? colors.warning + '15' : colors.surface,
                    borderColor: showCorrect ? colors.success : showWrong ? colors.warning : colors.border,
                    borderWidth: 2,
                  }]}
                  onPress={() => handleQuizAnswer(i)}
                  disabled={quizAnswer !== null}
                  activeOpacity={0.8}
                  accessibilityRole="radio"
                >
                  <Text style={[styles.quizOptionText, {
                    color: showCorrect ? colors.success : showWrong ? colors.warning : colors.text,
                    fontSize: scaleFontSize(18),
                    fontFamily: 'Inter_600SemiBold',
                  }]}>
                    {option.label}
                  </Text>
                  {showCorrect && <Ionicons name="checkmark-circle" size={28} color={colors.success} />}
                  {showWrong && <Ionicons name="close-circle" size={28} color={colors.warning} />}
                </TouchableOpacity>
              );
            })}
            {quizCorrect === false && (
              <Text style={[styles.quizFeedback, {
                color: colors.warning,
                fontSize: scaleFontSize(16),
                fontFamily: 'Inter_500Medium',
              }]}>
                Not quite. The correct answer is highlighted.
              </Text>
            )}
            {quizCorrect === true && (
              <Text style={[styles.quizFeedback, {
                color: colors.success,
                fontSize: scaleFontSize(16),
                fontFamily: 'Inter_500Medium',
              }]}>
                That's correct! Well done!
              </Text>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomArea}>
        <View style={styles.progressDots}>
          {lesson.steps.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, {
                backgroundColor: i === currentStepIndex ? colors.primary : i < currentStepIndex ? colors.success : colors.border,
                width: i === currentStepIndex ? 20 : 8,
              }]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.nextButton, {
            backgroundColor: canProceed ? colors.primary : colors.border,
          }]}
          onPress={handleNext}
          disabled={!canProceed}
          activeOpacity={0.8}
          accessibilityLabel={isLastStepOfLastLesson ? 'Finish module' : 'Next'}
        >
          <Text style={[styles.nextButtonText, {
            fontSize: scaleFontSize(20),
            fontFamily: 'Inter_600SemiBold',
            color: canProceed ? '#FFFFFF' : colors.textMuted,
          }]}>
            {isLastStepOfLastLesson ? 'Finish' : step.type === 'success' ? 'Continue' : 'Next'}
          </Text>
          <Ionicons
            name={isLastStepOfLastLesson ? 'checkmark' : 'arrow-forward'}
            size={24}
            color={canProceed ? '#FFFFFF' : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 56 },
  navBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  lessonInfo: { flex: 1, alignItems: 'center' },
  lessonTitle: {},
  lessonCount: {},
  contentScroll: { flex: 1 },
  contentContainer: { alignItems: 'center', paddingVertical: 20, gap: 20 },
  visualContainer: {
    width: 160,
    height: 160,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepTitle: { textAlign: 'center' },
  stepContent: { textAlign: 'center', paddingHorizontal: 8 },
  interactiveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    width: '100%',
    height: 72,
    borderRadius: 20,
    marginTop: 8,
  },
  interactiveBtnText: { color: '#FFFFFF' },
  feedbackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 20,
    borderRadius: 16,
    width: '100%',
  },
  feedbackText: {},
  quizContainer: { width: '100%', gap: 12, marginTop: 8 },
  quizOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
    minHeight: 72,
  },
  quizOptionText: {},
  quizFeedback: { textAlign: 'center', marginTop: 4 },
  bottomArea: { gap: 12, paddingTop: 8 },
  progressDots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  dot: { height: 8, borderRadius: 4 },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 72,
    borderRadius: 16,
    width: '100%',
  },
  nextButtonText: {},
});
