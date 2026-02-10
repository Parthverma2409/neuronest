import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { usePreferences } from '@/context/PreferencesContext';
import { useProgress } from '@/context/ProgressContext';
import { modules } from '@/data/lessons';

export default function ModulesScreen() {
  const insets = useSafeAreaInsets();
  const { colors, scaleFontSize, preferences } = usePreferences();
  const { getModuleProgress } = useProgress();

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const handleModulePress = (moduleId: string) => {
    if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: '/lesson', params: { moduleId } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { paddingTop: (insets.top || webTopInset) + 8 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {
          color: colors.text,
          fontSize: scaleFontSize(22),
          fontFamily: 'Inter_700Bold',
        }]}>
          Learning Modules
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: (insets.bottom || webBottomInset) + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {modules.map(mod => {
          const progress = getModuleProgress(mod.id);
          const progressPercent = Math.round(progress * 100);

          return (
            <TouchableOpacity
              key={mod.id}
              style={[styles.moduleCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => handleModulePress(mod.id)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={`${mod.title}, ${mod.lessons.length} lessons, ${mod.estimatedMinutes} minutes, ${progressPercent}% complete`}
            >
              <View style={[styles.moduleIconContainer, { backgroundColor: colors.surface }]}>
                <Ionicons name={mod.iconName as any} size={36} color={colors.primary} />
              </View>
              <View style={styles.moduleInfo}>
                <Text style={[styles.moduleTitle, {
                  color: colors.text,
                  fontSize: scaleFontSize(20),
                  fontFamily: 'Inter_600SemiBold',
                }]}>
                  {mod.title}
                </Text>
                <Text style={[styles.moduleSubtitle, {
                  color: colors.textLight,
                  fontSize: scaleFontSize(15),
                  fontFamily: 'Inter_400Regular',
                }]}>
                  {mod.lessons.length} lessons  {mod.estimatedMinutes} min
                </Text>
                {progressPercent > 0 && (
                  <View style={styles.moduleProgress}>
                    <View style={[styles.moduleProgressBg, { backgroundColor: colors.surfaceAlt }]}>
                      <View style={[styles.moduleProgressFill, {
                        backgroundColor: progressPercent === 100 ? colors.success : colors.primary,
                        width: `${progressPercent}%` as any,
                      }]} />
                    </View>
                    <Text style={[styles.moduleProgressText, {
                      color: colors.textMuted,
                      fontSize: scaleFontSize(12),
                      fontFamily: 'Inter_400Regular',
                    }]}>
                      {progressPercent}%
                    </Text>
                  </View>
                )}
              </View>
              <Ionicons name="chevron-forward" size={24} color={colors.textMuted} />
            </TouchableOpacity>
          );
        })}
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
  backButton: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { textAlign: 'center' },
  placeholder: { width: 48 },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, gap: 16, paddingTop: 8 },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
    minHeight: 100,
  },
  moduleIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleInfo: { flex: 1, gap: 4 },
  moduleTitle: {},
  moduleSubtitle: {},
  moduleProgress: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  moduleProgressBg: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  moduleProgressFill: { height: '100%', borderRadius: 3 },
  moduleProgressText: {},
});
