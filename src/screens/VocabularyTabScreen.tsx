import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme/colors';
import { allLessons } from '../data/lessons';
import { useProgressStore } from '../store/progressStore';

export function VocabularyTabScreen({ navigation }: any) {
  const lessonsProgress = useProgressStore((s) => s.lessons);

  const lessons = allLessons.filter((l) => l.vocabulary.length > 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Lug'at trenajyori</Text>
        <Text style={styles.subtitle}>Darsni tanlang va so'zlarni mashq qiling</Text>
      </View>

      <FlatList
        data={lessons}
        keyExtractor={(l) => String(l.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: lesson }) => {
          const progress = lessonsProgress[lesson.id];
          const learnedCount = progress?.vocabularyLearned?.length ?? 0;
          const total = lesson.vocabulary.length;
          const pct = total > 0 ? Math.round((learnedCount / total) * 100) : 0;

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('Flashcards', { lessonId: lesson.id })}
              activeOpacity={0.75}
            >
              <View style={styles.cardLeft}>
                <Text style={styles.lessonNum}>{lesson.number}-dars</Text>
                <Text style={styles.lessonTitle} numberOfLines={1}>
                  {lesson.titleUz.replace(/^\d+-dars:\s*/i, '')}
                </Text>
                <View style={styles.meta}>
                  <Text style={styles.metaText}>📝 {total} ta so'z</Text>
                  {learnedCount > 0 && (
                    <Text style={styles.learnedText}>✓ {learnedCount} o'rganildi</Text>
                  )}
                </View>
                {learnedCount > 0 && (
                  <View style={styles.barBg}>
                    <View style={[styles.barFill, { width: `${pct}%` }]} />
                  </View>
                )}
              </View>
              <View style={styles.cardRight}>
                <View style={styles.startBtn}>
                  <Text style={styles.startBtnText}>▶</Text>
                </View>
                <Text style={styles.wordCountBadge}>{total} ta</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.xs },

  list: { padding: spacing.md, gap: spacing.sm },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  cardLeft: { flex: 1, gap: spacing.xs },
  lessonNum: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  lessonTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  meta: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  metaText: { fontSize: 12, color: colors.textSecondary },
  learnedText: { fontSize: 12, color: colors.success, fontWeight: '600' },
  barBg: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginTop: spacing.xs,
  },
  barFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },

  cardRight: { alignItems: 'center', gap: spacing.xs },
  startBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtnText: { fontSize: 16, color: '#fff' },
  wordCountBadge: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
});
