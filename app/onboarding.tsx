import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { usePreferences, TextSizeOption, LearningModeOption } from '@/context/PreferencesContext';
import { LargeButton } from '@/components/LargeButton';

type StyleChoice = { id: TextSizeOption | 'calm'; label: string; iconName: keyof typeof Ionicons.glyphMap; description: string };
type LearnChoice = { id: LearningModeOption; label: string; iconName: keyof typeof Ionicons.glyphMap };

const styleChoices: StyleChoice[] = [
  { id: 'large', label: 'Large Text & Buttons', iconName: 'text', description: 'Easy to read and tap' },
  { id: 'extra-large', label: 'High Contrast Colors', iconName: 'contrast', description: 'Bold colors for clarity' },
  { id: 'calm', label: 'Calm & Simple Design', iconName: 'leaf-outline', description: 'Gentle on the eyes' },
];

const learnChoices: LearnChoice[] = [
  { id: 'read', label: 'Read text', iconName: 'book-outline' },
  { id: 'listen', label: 'Listen to audio', iconName: 'volume-high-outline' },
  { id: 'both', label: 'Both together', iconName: 'headset-outline' },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { preferences, updatePreference, colors, scaleFontSize } = usePreferences();
  const [step, setStep] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState<string>('large');
  const [selectedLearn, setSelectedLearn] = useState<LearningModeOption>('read');

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  const handleStyleSelect = (id: string) => {
    if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedStyle(id);
    if (id === 'extra-large') {
      updatePreference('highContrast', true);
      updatePreference('textSize', 'large');
    } else if (id === 'calm') {
      updatePreference('theme', 'sepia');
      updatePreference('reduceMotion', true);
      updatePreference('textSize', 'normal');
    } else {
      updatePreference('textSize', id as TextSizeOption);
    }
  };

  const handleLearnSelect = (id: LearningModeOption) => {
    if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedLearn(id);
    updatePreference('learningMode', id);
    if (id === 'listen' || id === 'both') {
      updatePreference('textToSpeech', true);
    }
  };

  const handleFinish = () => {
    updatePreference('onboardingComplete', true);
    router.replace('/home');
  };

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
    else router.back();
  };

  const renderDots = () => (
    <View style={styles.dots}>
      {[0, 1, 2].map(i => (
        <View
          key={i}
          style={[styles.dot, {
            backgroundColor: i === step ? colors.primary : colors.border,
            width: i === step ? 24 : 8,
          }]}
        />
      ))}
    </View>
  );

  const renderStep0 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.text, fontSize: scaleFontSize(26), fontFamily: 'Inter_700Bold' }]}>
        Choose Your Style
      </Text>
      <Text style={[styles.stepSubtitle, { color: colors.textLight, fontSize: scaleFontSize(16), fontFamily: 'Inter_400Regular' }]}>
        Pick what feels most comfortable
      </Text>
      <View style={styles.cardsContainer}>
        {styleChoices.map(choice => (
          <TouchableOpacity
            key={choice.id}
            style={[styles.card, {
              backgroundColor: selectedStyle === choice.id ? colors.primary : colors.surface,
              borderColor: selectedStyle === choice.id ? colors.primary : colors.border,
            }]}
            onPress={() => handleStyleSelect(choice.id)}
            activeOpacity={0.8}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedStyle === choice.id }}
            accessibilityLabel={choice.label}
          >
            <Ionicons
              name={choice.iconName}
              size={32}
              color={selectedStyle === choice.id ? '#FFFFFF' : colors.primary}
            />
            <View style={styles.cardTextContainer}>
              <Text style={[styles.cardTitle, {
                color: selectedStyle === choice.id ? '#FFFFFF' : colors.text,
                fontSize: scaleFontSize(18),
                fontFamily: 'Inter_600SemiBold',
              }]}>
                {choice.label}
              </Text>
              <Text style={[styles.cardDescription, {
                color: selectedStyle === choice.id ? 'rgba(255,255,255,0.8)' : colors.textLight,
                fontSize: scaleFontSize(14),
                fontFamily: 'Inter_400Regular',
              }]}>
                {choice.description}
              </Text>
            </View>
            {selectedStyle === choice.id && (
              <Ionicons name="checkmark-circle" size={28} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.text, fontSize: scaleFontSize(26), fontFamily: 'Inter_700Bold' }]}>
        How Would You Like to Learn?
      </Text>
      <Text style={[styles.stepSubtitle, { color: colors.textLight, fontSize: scaleFontSize(16), fontFamily: 'Inter_400Regular' }]}>
        Choose your preferred way
      </Text>
      <View style={styles.cardsContainer}>
        {learnChoices.map(choice => (
          <TouchableOpacity
            key={choice.id}
            style={[styles.radioCard, {
              backgroundColor: selectedLearn === choice.id ? colors.primary : colors.surface,
              borderColor: selectedLearn === choice.id ? colors.primary : colors.border,
            }]}
            onPress={() => handleLearnSelect(choice.id)}
            activeOpacity={0.8}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedLearn === choice.id }}
            accessibilityLabel={choice.label}
          >
            <View style={[styles.radioOuter, {
              borderColor: selectedLearn === choice.id ? '#FFFFFF' : colors.border,
            }]}>
              {selectedLearn === choice.id && <View style={styles.radioInner} />}
            </View>
            <Ionicons
              name={choice.iconName}
              size={28}
              color={selectedLearn === choice.id ? '#FFFFFF' : colors.primary}
            />
            <Text style={[styles.radioLabel, {
              color: selectedLearn === choice.id ? '#FFFFFF' : colors.text,
              fontSize: scaleFontSize(18),
              fontFamily: 'Inter_600SemiBold',
            }]}>
              {choice.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <View style={[styles.successIcon, { backgroundColor: colors.surface }]}>
        <Ionicons name="checkmark-circle" size={80} color={colors.success} />
      </View>
      <Text style={[styles.stepTitle, { color: colors.text, fontSize: scaleFontSize(26), fontFamily: 'Inter_700Bold' }]}>
        You're All Set!
      </Text>
      <Text style={[styles.stepSubtitle, { color: colors.textLight, fontSize: scaleFontSize(16), fontFamily: 'Inter_400Regular' }]}>
        You can change these settings anytime
      </Text>
      <View style={[styles.previewCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.previewTitle, { color: colors.text, fontSize: scaleFontSize(16), fontFamily: 'Inter_600SemiBold' }]}>
          Your Settings
        </Text>
        <View style={styles.previewRow}>
          <Ionicons name="text" size={20} color={colors.textLight} />
          <Text style={[styles.previewText, { color: colors.textLight, fontSize: scaleFontSize(15), fontFamily: 'Inter_400Regular' }]}>
            Text size: {preferences.textSize}
          </Text>
        </View>
        <View style={styles.previewRow}>
          <Ionicons name="headset-outline" size={20} color={colors.textLight} />
          <Text style={[styles.previewText, { color: colors.textLight, fontSize: scaleFontSize(15), fontFamily: 'Inter_400Regular' }]}>
            Learning: {preferences.learningMode}
          </Text>
        </View>
        <View style={styles.previewRow}>
          <Ionicons name="color-palette-outline" size={20} color={colors.textLight} />
          <Text style={[styles.previewText, { color: colors.textLight, fontSize: scaleFontSize(15), fontFamily: 'Inter_400Regular' }]}>
            Theme: {preferences.theme}{preferences.highContrast ? ' (high contrast)' : ''}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, {
      backgroundColor: colors.background,
      paddingTop: (insets.top || webTopInset) + 16,
      paddingBottom: (insets.bottom || webBottomInset) + 16,
    }]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleBack} style={styles.navButton} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        {step < 2 && (
          <TouchableOpacity onPress={() => { updatePreference('onboardingComplete', true); router.replace('/home'); }} accessibilityLabel="Skip setup">
            <Text style={[styles.skipText, { color: colors.textLight, fontSize: scaleFontSize(16), fontFamily: 'Inter_500Medium' }]}>
              Skip
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {renderDots()}

      <View style={styles.contentArea}>
        {step === 0 && renderStep0()}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
      </View>

      <View style={styles.bottomButtons}>
        {step < 2 ? (
          <LargeButton
            title="Next"
            onPress={handleNext}
            backgroundColor={colors.primary}
            textColor="#FFFFFF"
            iconName="arrow-forward"
          />
        ) : (
          <LargeButton
            title="Start Learning"
            onPress={handleFinish}
            backgroundColor={colors.primary}
            textColor="#FFFFFF"
            iconName="sparkles-outline"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 48 },
  navButton: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
  skipText: {},
  dots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, paddingVertical: 16 },
  dot: { height: 8, borderRadius: 4 },
  contentArea: { flex: 1, justifyContent: 'center' },
  stepContainer: { alignItems: 'center', gap: 16 },
  stepTitle: { textAlign: 'center', lineHeight: 36 },
  stepSubtitle: { textAlign: 'center', lineHeight: 24, marginBottom: 8 },
  cardsContainer: { width: '100%', gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    gap: 16,
  },
  cardTextContainer: { flex: 1 },
  cardTitle: {},
  cardDescription: { marginTop: 2 },
  radioCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    gap: 16,
    minHeight: 80,
  },
  radioOuter: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#FFFFFF' },
  radioLabel: {},
  successIcon: { width: 120, height: 120, borderRadius: 60, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  previewCard: { width: '100%', padding: 20, borderRadius: 16, borderWidth: 1, gap: 12, marginTop: 8 },
  previewTitle: { marginBottom: 4 },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  previewText: {},
  bottomButtons: { paddingVertical: 8 },
});
