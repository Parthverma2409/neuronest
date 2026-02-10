import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePreferences } from '@/context/PreferencesContext';
import { useProgress } from '@/context/ProgressContext';
import { LargeButton } from '@/components/LargeButton';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors, scaleFontSize } = usePreferences();
  const { getTotalProgress } = useProgress();

  const totalProgress = getTotalProgress();
  const progressPercent = Math.round(totalProgress * 100);

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  return (
    <View style={[styles.container, {
      backgroundColor: colors.background,
      paddingTop: (insets.top || webTopInset) + 20,
      paddingBottom: (insets.bottom || webBottomInset) + 20,
    }]}>
      <View style={styles.header}>
        <View style={[styles.greetingContainer, { backgroundColor: colors.surface }]}>
          <Ionicons name="sunny-outline" size={28} color={colors.warning} />
          <Text style={[styles.greeting, {
            color: colors.text,
            fontSize: scaleFontSize(24),
            fontFamily: 'Inter_700Bold',
          }]}>
            {getGreeting()}!
          </Text>
        </View>

        <View style={styles.progressSection}>
          <Text style={[styles.progressLabel, {
            color: colors.textLight,
            fontSize: scaleFontSize(15),
            fontFamily: 'Inter_500Medium',
          }]}>
            Your Progress
          </Text>
          <View style={[styles.progressBarBg, { backgroundColor: colors.surfaceAlt }]}>
            <View style={[styles.progressBarFill, {
              backgroundColor: colors.primary,
              width: `${Math.max(progressPercent, 2)}%` as any,
            }]} />
          </View>
          <Text style={[styles.progressText, {
            color: colors.textMuted,
            fontSize: scaleFontSize(14),
            fontFamily: 'Inter_400Regular',
          }]}>
            {progressPercent}% complete
          </Text>
        </View>
      </View>

      <View style={styles.buttonsArea}>
        <LargeButton
          title="Continue Learning"
          onPress={() => router.push('/modules')}
          backgroundColor={colors.primary}
          textColor="#FFFFFF"
          iconName="book-outline"
        />

        <LargeButton
          title="Your Progress"
          onPress={() => router.push('/progress')}
          backgroundColor={colors.surface}
          textColor={colors.text}
          iconName="bar-chart-outline"
          outlined={false}
        />

        <LargeButton
          title="Settings"
          onPress={() => router.push('/settings')}
          backgroundColor={colors.surface}
          textColor={colors.text}
          iconName="settings-outline"
          outlined={false}
        />
      </View>

      <View style={[styles.encouragement, { backgroundColor: colors.surface }]}>
        <Ionicons name="heart-outline" size={20} color={colors.primary} />
        <Text style={[styles.encouragementText, {
          color: colors.textLight,
          fontSize: scaleFontSize(14),
          fontFamily: 'Inter_400Regular',
        }]}>
          Every step forward is an achievement
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  header: { gap: 24 },
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 20,
    borderRadius: 20,
  },
  greeting: { lineHeight: 32 },
  progressSection: { gap: 8 },
  progressLabel: {},
  progressBarBg: { height: 12, borderRadius: 6, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 6 },
  progressText: {},
  buttonsArea: { gap: 12 },
  encouragement: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },
  encouragementText: { textAlign: 'center' },
});
