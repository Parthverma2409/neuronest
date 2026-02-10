import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { usePreferences } from '@/context/PreferencesContext';

interface LargeButtonProps {
  title: string;
  onPress: () => void;
  backgroundColor: string;
  textColor?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  outlined?: boolean;
}

export function LargeButton({
  title,
  onPress,
  backgroundColor,
  textColor = '#FFFFFF',
  iconName,
  disabled = false,
  outlined = false,
}: LargeButtonProps) {
  const { scaleFontSize, preferences } = usePreferences();

  const handlePress = () => {
    if (!preferences.reduceMotion) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        outlined
          ? { backgroundColor: 'transparent', borderWidth: 2, borderColor: backgroundColor }
          : { backgroundColor },
        disabled && styles.disabled,
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={`Double tap to ${title.toLowerCase()}`}
    >
      <View style={styles.inner}>
        <Text style={[styles.text, {
          color: outlined ? backgroundColor : textColor,
          fontSize: scaleFontSize(20),
          fontFamily: 'Inter_600SemiBold',
        }]}>
          {title}
        </Text>
        {iconName && (
          <Ionicons
            name={iconName}
            size={24}
            color={outlined ? backgroundColor : textColor}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 72,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  text: {
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
