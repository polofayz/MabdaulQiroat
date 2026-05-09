import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { useProgressStore } from '../store/progressStore';
import { allLessons } from '../data/lessons';

export function HomeScreen({ navigation }: any) {
  const stats = useProgressStore((s) => s.stats);
  const lessons = useProgressStore((s) => s.lessons);
  const init = useProgressStore((s) => s.init);

  useEffect(() => { init(); }, []);

  const completed = Object.values(lessons).filter((l) => l.completed).length;
  const learnedWords = Object.values(lessons).reduce((s, l) => s + l.vocabularyLearned.length, 0);
  const accuracy = stats.totalAttempts > 0 ? Math.round((stats.totalCorrect / stats.totalAttempts) * 100) : 0;

  const currentLesson = allLessons.find((l) => l.id === stats.currentLessonId) || allLessons[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>{uz.home.greeting}</Text>
          <Text style={styles.title}>{uz.appName}</Text>
          <Text style={styles.subtitle}>{uz.appSubtitle}</Text>
        </View>

        {/* Hero card: continue current lesson */}
        <Card style={styles.heroCard}>
          <Text style={styles.heroLabel}>{uz.home.todayLesson}</Text>
          <Text style={styles.heroTitle}>{currentLesson.titleUz}</Text>
          <Text style={styles.heroAr}>{currentLesson.titleAr}</Text>
          <View style={{ marginTop: spacing.md }}>
            <ProgressBar value={(currentLesson.vocabulary.length > 0 ? (lessons[currentLesson.id]?.vocabularyLearned.length || 0) / currentLesson.vocabulary.length : 0)} />
          </View>
          <TouchableOpacity
            style={styles.heroBtn}
            onPress={() => navigation.navigate('LessonDetail', { lessonId: currentLesson.id })}
          >
            <Text style={styles.heroBtnText}>
              {(lessons[currentLesson.id]?.vocabularyLearned.length || 0) > 0 ? uz.home.continue : uz.home.startLearning}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Stats */}
        <Text style={styles.sectionTitle}>{uz.home.progress}</Text>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{completed}</Text>
            <Text style={styles.statLabel}>{uz.home.completedLessons}</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{learnedWords}</Text>
            <Text style={styles.statLabel}>{uz.home.learnedWords}</Text>
          </Card>
        </View>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{stats.streak}</Text>
            <Text style={styles.statLabel}>{uz.home.streak} ({uz.home.days})</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{accuracy}%</Text>
            <Text style={styles.statLabel}>{uz.profile.accuracy}</Text>
          </Card>
        </View>

        {/* Quick actions */}
        <Text style={styles.sectionTitle}>{uz.home.quickActions}</Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Alphabet')}>
            <Text style={styles.actionEmoji}>أ</Text>
            <Text style={styles.actionLabel}>{uz.home.alphabet}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Lessons')}>
            <Text style={styles.actionEmoji}>📚</Text>
            <Text style={styles.actionLabel}>{uz.tabs.lessons}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Flashcards', { lessonId: currentLesson.id })}>
            <Text style={styles.actionEmoji}>🎴</Text>
            <Text style={styles.actionLabel}>{uz.home.flashcards}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('RandomTest')}>
            <Text style={styles.actionEmoji}>🎯</Text>
            <Text style={styles.actionLabel}>{uz.home.randomTest}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: { marginBottom: spacing.lg },
  greeting: { fontSize: 14, color: colors.textSecondary },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, marginTop: 4 },
  subtitle: { fontSize: 14, color: colors.textMuted },
  heroCard: { marginBottom: spacing.lg, backgroundColor: '#fff', borderColor: colors.primary, borderWidth: 1.5 },
  heroLabel: { fontSize: 12, color: colors.primary, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '600' },
  heroTitle: { fontSize: 20, fontWeight: '700', color: colors.text, marginTop: spacing.xs },
  heroAr: { fontSize: 22, color: colors.primaryDark, marginTop: spacing.xs, textAlign: 'right', writingDirection: 'rtl' },
  heroBtn: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md, marginTop: spacing.md, alignItems: 'center' },
  heroBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: spacing.md, marginTop: spacing.sm },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  statCard: { flex: 1, alignItems: 'center', padding: spacing.md },
  statValue: { fontSize: 28, fontWeight: '700', color: colors.primary },
  statLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 4, textAlign: 'center' },
  actionsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  actionCard: { flex: 1, backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, alignItems: 'center' },
  actionEmoji: { fontSize: 36, marginBottom: spacing.xs },
  actionLabel: { fontSize: 13, fontWeight: '600', color: colors.text },
});
