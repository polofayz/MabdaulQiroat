import React from 'react';
import { Text, View, TextStyle, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../theme/colors';
import { speakArabic } from '../utils/speech';

interface Props {
  text: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  speakable?: boolean;
  style?: TextStyle;
  align?: 'right' | 'center' | 'left';
}

const sizeMap = { sm: 18, md: 22, lg: 28, xl: 36 };

export function ArabicText({ text, size = 'md', speakable, style, align = 'right' }: Props) {
  const fontSize = sizeMap[size];
  const content = (
    <Text
      style={[
        styles.arabic,
        {
          fontSize,
          lineHeight: fontSize * 1.7,
          textAlign: align,
          writingDirection: 'rtl',
        },
        style,
      ]}
    >
      {text}
    </Text>
  );

  if (speakable) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={() => speakArabic(text)} style={styles.speakable}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  arabic: {
    color: colors.text,
    fontFamily: undefined, // Системний шрифт; iOS / Android арабчани мукаммал кўрсатади
    fontWeight: '500',
  },
  speakable: {
    backgroundColor: colors.arabicBg,
    borderRadius: radius.md,
    padding: spacing.md,
  },
});
