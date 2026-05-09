import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { allLessons } from '../data/lessons';
import { useProgressStore } from '../store/progressStore';

export function LessonsListScreen({ navigation }: any) {
  const lessons = useProgressStore((s) => s.lessons);
  const currentId = useProgressStore((s) => s.stats.currentLessonId);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>{uz.lessons.title}</Text>
        <Text style={styles.subtitle}>{allLessons.length} {uz.lessons.lesson.toLowerCase()}lar</Text>
      </View>
      <FlatList
        data={allLessons}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const progress = lessons[item.id];
          const status = progress?.completed ? 'completed' : progress?.lastVisited ? 'inProgress' : 'notStarted';
          const isLocked = item.id > currentId + 1;
          const wordsLearned = progress?.vocabularyLearned.length || 0;
          const totalWords = item.vocabulary.length;
          const progressPct = totalWords > 0 ? wordsLearned / totalWords : 0;

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={isLocked}
              style={[styles.lessonCard, isLocked && styles.locked]}
              onPress={() => navigation.navigate('LessonDetail', { lessonId: item.id })}
            >
              <View style={styles.lessonNumber}>
                <Text style={styles.lessonNumberText}>{item.number}</Text>
              </View>
              <View style={styles.lessonContent}>
                <Text style={styles.lessonTitle}>{item.titleUz}</Text>
                <Text style={styles.lessonAr}>{item.titleAr}</Text>
                <View style={styles.lessonMeta}>
                  <Text style={styles.lessonMetaText}>📚 {totalWords} so\'z</Text>
                  <Text style={styles.lessonMetaText}>⏱ {item.estimatedMinutes} {uz.lessonDetail.minutesEstimate}</Text>
                </View>
                {progressPct > 0 && (
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${progressPct * 100}%` }]} />
                  </View>
                )}
              </View>
              <View style={styles.statusBadge}>
                {status === 'completed' && <Text style={styles.statusCompleted}>✓</Text>}
                {status === 'inProgress' && <Text style={styles.statusInProgress}>•</Text>}
                {isLocked && <Text style={styles.statusLocked}>🔒</Text>}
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
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
  list: { padding: spacing.lg, paddingTop: 0 },
  lessonCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  locked: { opacity: 0.5 },
  lessonNumber: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  lessonNumberText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  lessonContent: { flex: 1 },
  lessonTitle: { fontSize: 15, fontWeight: '600', color: colors.text },
  lessonAr: { fontSize: 14, color: colors.primaryDark, marginTop: 2, textAlign: 'right', writingDirection: 'rtl' },
  lessonMeta: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs },
  lessonMetaText: { fontSize: 11, color: colors.textMuted },
  progressTrack: { height: 4, backgroundColor: colors.border, borderRadius: 2, marginTop: spacing.xs, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 2 },
  statusBadge: { width: 28, alignItems: 'center' },
  statusCompleted: { fontSize: 22, color: colors.success },
  statusInProgress: { fontSize: 32, color: colors.warning },
  statusLocked: { fontSize: 16 },
});
