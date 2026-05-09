import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { arabicAlphabet } from '../data/alphabet';
import { speakArabic } from '../utils/speech';

export function AlphabetScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{uz.home.alphabet}</Text>
          <Text style={styles.subtitle}>الْأَبْجَدِيَّةُ الْعَرَبِيَّةُ • {arabicAlphabet.length} ta harf</Text>
        </View>
      </View>
      <FlatList
        data={arabicAlphabet}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.letterCard}
            onPress={() => speakArabic(item.letter)}
            activeOpacity={0.7}
          >
            <Text style={styles.letter}>{item.letter}</Text>
            <Text style={styles.letterName}>{item.name}</Text>
            <Text style={styles.translit}>[{item.transliteration}]</Text>
            <View style={styles.formsRow}>
              <Text style={styles.formText}>{item.initial}</Text>
              <Text style={styles.formText}>{item.medial}</Text>
              <Text style={styles.formText}>{item.final}</Text>
            </View>
            <View style={styles.exampleBox}>
              <Text style={styles.exampleAr}>{item.example}</Text>
              <Text style={styles.exampleTr}>{item.exampleTranslation}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', padding: spacing.lg, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.card },
  backBtn: { fontSize: 28, color: colors.primary, paddingRight: spacing.md },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  list: { padding: spacing.md },
  letterCard: {
    flex: 1, margin: spacing.xs,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center',
    minHeight: 200,
  },
  letter: { fontSize: 56, color: colors.primaryDark, fontWeight: '500' },
  letterName: { fontSize: 14, fontWeight: '600', color: colors.text, marginTop: 2 },
  translit: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  formsRow: { flexDirection: 'row-reverse', gap: spacing.sm, marginTop: spacing.sm, paddingVertical: spacing.xs, paddingHorizontal: spacing.sm, backgroundColor: colors.arabicBg, borderRadius: radius.sm },
  formText: { fontSize: 18, color: colors.text },
  exampleBox: { marginTop: spacing.sm, alignItems: 'center' },
  exampleAr: { fontSize: 18, color: colors.primary, fontWeight: '500' },
  exampleTr: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
});
