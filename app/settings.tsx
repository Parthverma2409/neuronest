import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { usePreferences, TextSizeOption, ThemeOption, ReadingPaceOption } from '@/context/PreferencesContext';

interface ToggleRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
}

function ToggleRow({ icon, label, value, onValueChange }: ToggleRowProps) {
  const { colors, scaleFontSize, preferences } = usePreferences();

  const handleChange = (val: boolean) => {
    if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onValueChange(val);
  };

  return (
    <View style={[settStyles.toggleRow, { borderBottomColor: colors.border }]}>
      <View style={settStyles.toggleLeft}>
        <Ionicons name={icon} size={24} color={colors.primary} />
        <Text style={[settStyles.toggleLabel, {
          color: colors.text,
          fontSize: scaleFontSize(18),
          fontFamily: 'Inter_500Medium',
        }]}>
          {label}
        </Text>
      </View>
      <Switch
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
        value={value}
        onValueChange={handleChange}
        style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
        accessibilityLabel={`${label} toggle`}
      />
    </View>
  );
}

interface SegmentRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (val: string) => void;
}

function SegmentRow({ icon, label, options, selected, onSelect }: SegmentRowProps) {
  const { colors, scaleFontSize, preferences } = usePreferences();

  return (
    <View style={[settStyles.segmentRow, { borderBottomColor: colors.border }]}>
      <View style={settStyles.segmentHeader}>
        <Ionicons name={icon} size={24} color={colors.primary} />
        <Text style={[settStyles.toggleLabel, {
          color: colors.text,
          fontSize: scaleFontSize(18),
          fontFamily: 'Inter_500Medium',
        }]}>
          {label}
        </Text>
      </View>
      <View style={[settStyles.segmentContainer, { backgroundColor: colors.surfaceAlt }]}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[settStyles.segmentButton, selected === opt.value && { backgroundColor: colors.primary }]}
            onPress={() => {
              if (!preferences.reduceMotion) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onSelect(opt.value);
            }}
            activeOpacity={0.8}
            accessibilityRole="radio"
            accessibilityState={{ selected: selected === opt.value }}
          >
            <Text style={[settStyles.segmentText, {
              color: selected === opt.value ? '#FFFFFF' : colors.text,
              fontSize: scaleFontSize(14),
              fontFamily: selected === opt.value ? 'Inter_600SemiBold' : 'Inter_400Regular',
            }]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { preferences, updatePreference, resetPreferences, colors, scaleFontSize } = usePreferences();

  const webTopInset = Platform.OS === 'web' ? 67 : 0;
  const webBottomInset = Platform.OS === 'web' ? 34 : 0;

  return (
    <View style={[settStyles.container, { backgroundColor: colors.background }]}>
      <View style={[settStyles.topBar, { paddingTop: (insets.top || webTopInset) + 8 }]}>
        <TouchableOpacity onPress={() => router.back()} style={settStyles.backBtn} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[settStyles.headerTitle, {
          color: colors.text,
          fontSize: scaleFontSize(22),
          fontFamily: 'Inter_700Bold',
        }]}>
          Settings
        </Text>
        <View style={settStyles.backBtn} />
      </View>

      <ScrollView
        style={settStyles.scrollView}
        contentContainerStyle={[settStyles.scrollContent, { paddingBottom: (insets.bottom || webBottomInset) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[settStyles.sectionTitle, {
          color: colors.textMuted,
          fontSize: scaleFontSize(13),
          fontFamily: 'Inter_600SemiBold',
        }]}>
          DISPLAY
        </Text>
        <View style={[settStyles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SegmentRow
            icon="text"
            label="Text Size"
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'large', label: 'Large' },
              { value: 'extra-large', label: 'Extra Large' },
            ]}
            selected={preferences.textSize}
            onSelect={(val) => updatePreference('textSize', val as TextSizeOption)}
          />
          <ToggleRow
            icon="contrast"
            label="High Contrast"
            value={preferences.highContrast}
            onValueChange={(val) => updatePreference('highContrast', val)}
          />
          <SegmentRow
            icon="color-palette-outline"
            label="Theme"
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
              { value: 'sepia', label: 'Sepia' },
            ]}
            selected={preferences.theme}
            onSelect={(val) => updatePreference('theme', val as ThemeOption)}
          />
        </View>

        <Text style={[settStyles.sectionTitle, {
          color: colors.textMuted,
          fontSize: scaleFontSize(13),
          fontFamily: 'Inter_600SemiBold',
        }]}>
          ACCESSIBILITY
        </Text>
        <View style={[settStyles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ToggleRow
            icon="film-outline"
            label="Reduce Motion"
            value={preferences.reduceMotion}
            onValueChange={(val) => updatePreference('reduceMotion', val)}
          />
          <ToggleRow
            icon="volume-high-outline"
            label="Read Aloud"
            value={preferences.textToSpeech}
            onValueChange={(val) => updatePreference('textToSpeech', val)}
          />
          <SegmentRow
            icon="speedometer-outline"
            label="Reading Pace"
            options={[
              { value: 'slow', label: 'Slow' },
              { value: 'normal', label: 'Normal' },
              { value: 'fast', label: 'Fast' },
            ]}
            selected={preferences.readingPace}
            onSelect={(val) => updatePreference('readingPace', val as ReadingPaceOption)}
          />
        </View>

        <TouchableOpacity
          style={[settStyles.resetButton, { borderColor: colors.border }]}
          onPress={resetPreferences}
          activeOpacity={0.8}
          accessibilityLabel="Reset all settings to default"
        >
          <Ionicons name="refresh" size={20} color={colors.textMuted} />
          <Text style={[settStyles.resetText, {
            color: colors.textMuted,
            fontSize: scaleFontSize(16),
            fontFamily: 'Inter_500Medium',
          }]}>
            Reset to Default
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const settStyles = StyleSheet.create({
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
  scrollContent: { paddingHorizontal: 20, gap: 8 },
  sectionTitle: { marginTop: 16, marginBottom: 4, paddingHorizontal: 4, letterSpacing: 1 },
  section: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 64,
    borderBottomWidth: 0.5,
  },
  toggleLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  toggleLabel: {},
  segmentRow: { paddingHorizontal: 16, paddingVertical: 14, gap: 10, borderBottomWidth: 0.5 },
  segmentHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  segmentContainer: { flexDirection: 'row', borderRadius: 10, padding: 3 },
  segmentButton: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  segmentText: { textAlign: 'center' },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
  },
  resetText: {},
});
