export interface FeatureInfo {
  id: string;
  category: 'ADHD' | 'Dyslexia' | 'Autism' | 'Sensory';
  iconName: string;
  iconFamily: 'Ionicons' | 'MaterialIcons' | 'MaterialCommunityIcons' | 'Feather';
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
}

export interface FeatureCategory {
  name: string;
  iconName: string;
  iconFamily: 'Ionicons' | 'MaterialIcons' | 'MaterialCommunityIcons';
  color: string;
}

export const categories: FeatureCategory[] = [
  { name: 'ADHD', iconName: 'flashlight-outline', iconFamily: 'Ionicons', color: '#FF9800' },
  { name: 'Dyslexia', iconName: 'book-outline', iconFamily: 'Ionicons', color: '#2196F3' },
  { name: 'Autism', iconName: 'extension-puzzle-outline', iconFamily: 'Ionicons', color: '#9C27B0' },
  { name: 'Sensory', iconName: 'leaf-outline', iconFamily: 'Ionicons', color: '#4CAF50' },
];

export const features: FeatureInfo[] = [
  {
    id: 'oneTaskReveal',
    category: 'ADHD',
    iconName: 'eye-outline',
    iconFamily: 'Ionicons',
    title: 'One-Task Reveal',
    description: 'See one step at a time',
    longDescription: 'Shows content progressively to reduce overwhelm and maintain focus on the current task.',
    benefits: ['Reduces cognitive overload', 'Maintains focus', 'Prevents overwhelm'],
  },
  {
    id: 'focusTimer',
    category: 'ADHD',
    iconName: 'timer-outline',
    iconFamily: 'Ionicons',
    title: 'Focus Timer',
    description: 'Gentle timed focus sessions',
    longDescription: 'A non-punitive focus timer with gentle completion cues. No pressure, just support.',
    benefits: ['Encourages focused work', 'Gentle completion feedback', 'No pressure'],
  },
  {
    id: 'hapticFeedback',
    category: 'ADHD',
    iconName: 'hand-left-outline',
    iconFamily: 'Ionicons',
    title: 'Haptic Feedback',
    description: 'Feel taps and confirmations',
    longDescription: 'Different vibration patterns for actions, confirmations, and successes.',
    benefits: ['Physical action feedback', 'Confirms interactions', 'Customizable intensity'],
  },
  {
    id: 'fontSwitcher',
    category: 'Dyslexia',
    iconName: 'text-outline',
    iconFamily: 'Ionicons',
    title: 'Font Switcher',
    description: 'Choose comfortable fonts',
    longDescription: 'Try different fonts designed to improve readability, including dyslexia-friendly options.',
    benefits: ['Improves letter recognition', 'Reduces reading fatigue', 'Customizable sizing'],
  },
  {
    id: 'ttsHighlight',
    category: 'Dyslexia',
    iconName: 'volume-high-outline',
    iconFamily: 'Ionicons',
    title: 'Word-by-Word TTS',
    description: 'Hear words as they highlight',
    longDescription: 'Each word lights up as it is read aloud, helping you follow along.',
    benefits: ['Improves reading comprehension', 'Multi-sensory learning', 'Adjustable speed'],
  },
  {
    id: 'transitionPreview',
    category: 'Autism',
    iconName: 'navigate-outline',
    iconFamily: 'Ionicons',
    title: 'Transition Preview',
    description: 'See what comes next before it happens',
    longDescription: 'Shows a preview banner before screen changes so nothing feels sudden or unexpected.',
    benefits: ['Reduces anxiety about changes', 'Predictable navigation', 'Countdown option'],
  },
  {
    id: 'animationIntensity',
    category: 'Autism',
    iconName: 'speedometer-outline',
    iconFamily: 'Ionicons',
    title: 'Animation Intensity',
    description: 'Control how things move on screen',
    longDescription: 'Adjust animation speed and intensity from none to full, finding what feels comfortable.',
    benefits: ['Reduces visual stimulation', 'Customizable comfort level', 'Respects your pace'],
  },
  {
    id: 'colorControl',
    category: 'Sensory',
    iconName: 'color-palette-outline',
    iconFamily: 'Ionicons',
    title: 'Color & Contrast',
    description: 'Adjust colors and intensity',
    longDescription: 'Control color temperature, contrast, and saturation to find the most comfortable visual experience.',
    benefits: ['Reduces eye strain', 'Customizable comfort', 'Multiple temperature options'],
  },
  {
    id: 'calmMode',
    category: 'Sensory',
    iconName: 'moon-outline',
    iconFamily: 'Ionicons',
    title: 'Emergency Calm Mode',
    description: 'Instant calming environment',
    longDescription: 'One tap to enter a calming space with a breathing guide, reduced colors, and no distractions.',
    benefits: ['Instant calming effect', 'Guided breathing', 'Safe space'],
  },
];
