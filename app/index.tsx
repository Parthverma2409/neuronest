import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePreferences } from '@/context/PreferencesContext';
import { LargeButton } from '@/components/LargeButton';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { preferences, colors, scaleFontSize, isLoading } = usePreferences();

  useEffect(() => {
    if (!isLoading && preferences.onboardingComplete) {
      router.replace('/home');
    }
  }, [isLoading, preferences.onboardingComplete]);

  if (isLoading) return null;

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  return (
    <View style={[styles.container, {
      backgroundColor: colors.background,
      paddingTop: (insets.top || webTopInset) + 40,
      paddingBottom: (insets.bottom || webBottomInset) + 20,
    }]}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
          <Ionicons name="book-outline" size={60} color={colors.primary} />
        </View>

        <Text style={[styles.appName, {
          color: colors.text,
          fontSize: scaleFontSize(32),
          fontFamily: 'Inter_700Bold',
        }]}>
          NeuroNest
        </Text>

        <Text style={[styles.tagline, {
          color: colors.textLight,
          fontSize: scaleFontSize(18),
          fontFamily: 'Inter_400Regular',
        }]}>
          Learn at your own pace
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <LargeButton
          title="Start Learning"
          onPress={() => router.push('/onboarding')}
          backgroundColor={colors.primary}
          textColor="#FFFFFF"
          iconName="arrow-forward"
        />

        <LargeButton
          title="Customize Settings"
          onPress={() => router.push('/settings')}
          backgroundColor={colors.secondary}
          textColor="#FFFFFF"
          iconName="settings-outline"
        />

        <Text style={[styles.bottomText, {
          color: colors.textMuted,
          fontSize: scaleFontSize(14),
          fontFamily: 'Inter_400Regular',
        }]}>
          Made for comfortable learning
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  appName: {
    textAlign: 'center',
  },
  tagline: {
    textAlign: 'center',
    lineHeight: 28,
  },
  buttonContainer: {
    gap: 12,
    alignItems: 'center',
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 8,
  },
});
