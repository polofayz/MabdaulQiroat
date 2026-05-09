import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/colors';

interface Props {
  value: number; // 0..1
  height?: number;
  color?: string;
  bg?: string;
}

export function ProgressBar({ value, height = 8, color = colors.primary, bg = colors.border }: Props) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <View style={[styles.outer, { height, backgroundColor: bg, borderRadius: height / 2 }]}>
      <View style={[styles.inner, { width: `${v * 100}%`, backgroundColor: color, borderRadius: height / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { width: '100%', overflow: 'hidden' },
  inner: { height: '100%' },
});
