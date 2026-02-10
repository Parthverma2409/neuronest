import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePreferences } from '@/context/PreferencesContext';
import { useProgress } from '@/context/ProgressContext';
import { modules } from '@/data/lessons';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const { colors, scaleFontSize } = usePreferences();
  const { progress, getTotalProgress, getModuleProgress } = useProgress();

  const totalProgress = getTotalProgress();
  const totalPercent = Math.round(totalProgress * 100);

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const completedLessons = progress.filter(p => p.completed);
  const inProgressLessons = progress.filter(p => !p.completed && p.currentStep > 0);

  const getLessonTitle = (moduleId: string, lessonId: string) => {
    const mod = modules.find(m => m.id === moduleId);
    const lesson = mod?.lessons.find(l => l.id === lessonId);
    return lesson?.title || 'Unknown Lesson';
  };

  const getModuleTitle = (moduleId: string) => {
    const mod = modules.find(m => m.id === moduleId);
    return mod?.title || 'Unknown Module';
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { paddingTop: (insets.top || webTopInset) + 8 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {
          color: colors.text,
          fontSize: scaleFontSize(22),
          fontFamily: 'Inter_700Bold',
        }]}>
          Your Journey
        </Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: (insets.bottom || webBottomInset) + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.overallCard, { backgroundColor: colors.surface }]}>
          <View style={styles.circleContainer}>
            <View style={[styles.circle, { borderColor: colors.primary }]}>
              <Text style={[styles.circleText, {
                color: colors.primary,
                fontSize: scaleFontSize(28),
                fontFamily: 'Inter_700Bold',
              }]}>
                {totalPercent}%
              </Text>
            </View>
          </View>
          <Text style={[styles.overallLabel, {
            color: colors.textLight,
            fontSize: scaleFontSize(16),
            fontFamily: 'Inter_500Medium',
          }]}>
            Overall Progress
          </Text>
          <Text style={[styles.encouragementText, {
            color: colors.textMuted,
            fontSize: scaleFontSize(14),
            fontFamily: 'Inter_400Regular',
          }]}>
            {totalPercent === 0
              ? 'Start your first lesson to begin your journey!'
              : totalPercent < 50
              ? 'You are making great progress. Keep it up!'
              : totalPercent < 100
              ? 'Amazing work! You are more than halfway there!'
              : 'Congratulations! You have completed all lessons!'}
          </Text>
        </View>

        {modules.map(mod => {
          const modProgress = Math.round(getModuleProgress(mod.id) * 100);
          return (
            <View key={mod.id} style={[styles.moduleProgressCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.moduleProgressHeader}>
                <Ionicons name={mod.iconName as any} size={24} color={colors.primary} />
                <Text style={[styles.moduleProgressTitle, {
                  color: colors.text,
                  fontSize: scaleFontSize(17),
                  fontFamily: 'Inter_600SemiBold',
                }]}>
                  {mod.title}
                </Text>
                <Text style={[styles.moduleProgressPercent, {
                  color: modProgress === 100 ? colors.success : colors.textMuted,
                  fontSize: scaleFontSize(14),
                  fontFamily: 'Inter_600SemiBold',
                }]}>
                  {modProgress}%
                </Text>
              </View>
              <View style={[styles.moduleProgressBar, { backgroundColor: colors.surfaceAlt }]}>
                <View style={[styles.moduleProgressFill, {
                  backgroundColor: modProgress === 100 ? colors.success : colors.primary,
                  width: `${Math.max(modProgress, 2)}%` as any,
                }]} />
              </View>
            </View>
          );
        })}

        {completedLessons.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, {
              color: colors.textMuted,
              fontSize: scaleFontSize(13),
              fontFamily: 'Inter_600SemiBold',
            }]}>
              COMPLETED
            </Text>
            {completedLessons.map((item, i) => (
              <View key={i} style={[styles.milestoneCard, { backgroundColor: colors.success + '10', borderColor: colors.success + '30' }]}>
                <Ionicons name="checkmark-circle" size={28} color={colors.success} />
                <View style={styles.milestoneInfo}>
                  <Text style={[styles.milestoneTitle, {
                    color: colors.text,
                    fontSize: scaleFontSize(16),
                    fontFamily: 'Inter_600SemiBold',
                  }]}>
                    {getLessonTitle(item.moduleId, item.lessonId)}
                  </Text>
                  <Text style={[styles.milestoneSubtitle, {
                    color: colors.textLight,
                    fontSize: scaleFontSize(13),
                    fontFamily: 'Inter_400Regular',
                  }]}>
                    {getModuleTitle(item.moduleId)} {item.completedAt ? `\u00B7 ${formatDate(item.completedAt)}` : ''}
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}

        {inProgressLessons.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, {
              color: colors.textMuted,
              fontSize: scaleFontSize(13),
              fontFamily: 'Inter_600SemiBold',
            }]}>
              IN PROGRESS
            </Text>
            {inProgressLessons.map((item, i) => (
              <View key={i} style={[styles.milestoneCard, { backgroundColor: colors.warning + '10', borderColor: colors.warning + '30' }]}>
                <Ionicons name="time-outline" size={28} color={colors.warning} />
                <View style={styles.milestoneInfo}>
                  <Text style={[styles.milestoneTitle, {
                    color: colors.text,
                    fontSize: scaleFontSize(16),
                    fontFamily: 'Inter_600SemiBold',
                  }]}>
                    {getLessonTitle(item.moduleId, item.lessonId)}
                  </Text>
                  <Text style={[styles.milestoneSubtitle, {
                    color: colors.textLight,
                    fontSize: scaleFontSize(13),
                    fontFamily: 'Inter_400Regular',
                  }]}>
                    {getModuleTitle(item.moduleId)}
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}

        {completedLessons.length === 0 && inProgressLessons.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="leaf-outline" size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, {
              color: colors.textMuted,
              fontSize: scaleFontSize(16),
              fontFamily: 'Inter_400Regular',
            }]}>
              Your learning milestones will appear here as you progress through lessons.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { textAlign: 'center' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, gap: 12, paddingTop: 8 },
  overallCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 20,
    gap: 12,
  },
  circleContainer: { marginBottom: 4 },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: {},
  overallLabel: {},
  encouragementText: { textAlign: 'center', lineHeight: 22 },
  moduleProgressCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
  },
  moduleProgressHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  moduleProgressTitle: { flex: 1 },
  moduleProgressPercent: {},
  moduleProgressBar: { height: 8, borderRadius: 4, overflow: 'hidden' },
  moduleProgressFill: { height: '100%', borderRadius: 4 },
  sectionLabel: { marginTop: 12, paddingHorizontal: 4, letterSpacing: 1 },
  milestoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 14,
  },
  milestoneInfo: { flex: 1, gap: 2 },
  milestoneTitle: {},
  milestoneSubtitle: {},
  emptyState: { alignItems: 'center', gap: 12, paddingVertical: 40, paddingHorizontal: 20 },
  emptyText: { textAlign: 'center', lineHeight: 24 },
});
