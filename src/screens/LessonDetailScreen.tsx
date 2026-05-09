import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { allLessons } from '../data/lessons';
import { useProgressStore } from '../store/progressStore';
import { ArabicText } from '../components/ArabicText';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { speakArabic, stopSpeech } from '../utils/speech';

type Section = 'overview' | 'reading' | 'vocabulary' | 'exercises' | 'test';

export function LessonDetailScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const lesson = allLessons.find((l) => l.id === lessonId)!;

  const visit = useProgressStore((s) => s.visitLesson);
  const lessonProgress = useProgressStore((s) => s.lessons[lessonId]);
  const markVocab = useProgressStore((s) => s.markVocabularyLearned);
  const [section, setSection] = useState<Section>('overview');
  const [showTransliteration, setShowTransliteration] = useState(true);

  useEffect(() => {
    visit(lessonId);
    return () => stopSpeech();
  }, [lessonId]);

  const tabs: { key: Section; label: string }[] = [
    { key: 'overview', label: '📋' },
    { key: 'reading', label: uz.lessons.text },
    { key: 'vocabulary', label: uz.lessons.vocabulary },
    { key: 'exercises', label: uz.lessons.exercises },
    { key: 'test', label: uz.lessons.test },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>{lesson.titleUz}</Text>
          <Text style={styles.headerAr}>{lesson.titleAr}</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        {tabs.map((t) => (
          <TouchableOpacity
            key={t.key}
            onPress={() => setSection(t.key)}
            style={[styles.tab, section === t.key && styles.tabActive]}
          >
            <Text style={[styles.tabText, section === t.key && styles.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {section === 'overview' && (
          <View>
            <Card>
              <Text style={styles.lessonHeader}>{lesson.titleAr}</Text>
              <Text style={styles.metaRow}>📚 {lesson.vocabulary.length} {uz.lessonDetail.wordsCount}</Text>
              <Text style={styles.metaRow}>📝 {lesson.exercises.reduce((s, e) => s + e.items.length, 0)} {uz.lessonDetail.exercisesCount}</Text>
              <Text style={styles.metaRow}>⏱ {lesson.estimatedMinutes} {uz.lessonDetail.minutesEstimate}</Text>
              {lesson.grammarNote && (
                <View style={styles.grammarBox}>
                  <Text style={styles.grammarTitle}>📖 Grammatik izoh</Text>
                  <Text style={styles.grammarText}>{lesson.grammarNote}</Text>
                </View>
              )}
            </Card>
            <Button title={uz.lessons.text} onPress={() => setSection('reading')} style={{ marginTop: spacing.md }} />
            <Button title={uz.lessons.vocabulary} variant="secondary" onPress={() => setSection('vocabulary')} style={{ marginTop: spacing.md }} />
            <Button title={uz.lessons.exercises} variant="outline" onPress={() => setSection('exercises')} style={{ marginTop: spacing.md }} />
            <Button title={uz.lessons.test} variant="outline" onPress={() => navigation.navigate('Test', { lessonId })} style={{ marginTop: spacing.md }} />
          </View>
        )}

        {section === 'reading' && (
          <View>
            <Card style={{ backgroundColor: colors.arabicBg }}>
              <Text style={styles.sectionLabel}>الْمَتْنُ • Matn</Text>
              <ArabicText text={lesson.reading.arabicText} size="lg" />
              <View style={styles.readBtns}>
                <Button title={`🔊 ${uz.lessonDetail.listen}`} size="sm" onPress={() => speakArabic(lesson.reading.arabicText)} />
                <Button title={`🐢 ${uz.lessonDetail.listenSlow}`} size="sm" variant="outline" onPress={() => speakArabic(lesson.reading.arabicText, { slow: true })} />
              </View>
            </Card>

            <View style={styles.toggleRow}>
              <TouchableOpacity onPress={() => setShowTransliteration((s) => !s)}>
                <Text style={styles.toggleText}>
                  {showTransliteration ? '👁 Transliteratsiya yashirish' : '👁 Transliteratsiyani ko\'rsatish'}
                </Text>
              </TouchableOpacity>
            </View>

            {lesson.reading.sentences.map((s) => (
              <Card key={s.id} style={{ marginTop: spacing.md }}>
                <ArabicText text={s.arabic} size="md" speakable />
                {showTransliteration && (
                  <Text style={styles.translit}>{s.transliteration}</Text>
                )}
                <Text style={styles.translation}>{s.translation}</Text>
              </Card>
            ))}
          </View>
        )}

        {section === 'vocabulary' && (
          <View>
            <Text style={styles.tip}>{uz.vocabulary.tap}</Text>
            {lesson.vocabulary.map((v) => {
              const learned = lessonProgress?.vocabularyLearned.includes(v.id);
              return (
                <Card key={v.id} style={{ marginBottom: spacing.md }}>
                  <View style={styles.vocabRow}>
                    <ArabicText text={v.arabic} size="lg" speakable />
                    {learned && <Text style={styles.learnedBadge}>✓</Text>}
                  </View>
                  <Text style={styles.translit}>{v.transliteration}</Text>
                  <Text style={styles.translation}>{v.translation}</Text>
                  {v.arabicPlural && <Text style={styles.extraInfo}>Ko\'plik: <ArabicText text={v.arabicPlural} size="sm" /></Text>}
                  {v.past && <Text style={styles.extraInfo}>Mozii: {v.past} • Muzore\': {v.present} • Amr: {v.imperative}</Text>}
                  {!learned && (
                    <TouchableOpacity onPress={() => markVocab(lessonId, v.id)} style={styles.markBtn}>
                      <Text style={styles.markBtnText}>✓ Yodladim</Text>
                    </TouchableOpacity>
                  )}
                </Card>
              );
            })}
            <Button
              title={`🎴 ${uz.home.flashcards} (${lesson.vocabulary.length} ta so\'z)`}
              onPress={() => navigation.navigate('Flashcards', { lessonId })}
              style={{ marginTop: spacing.md }}
            />
          </View>
        )}

        {section === 'exercises' && (
          <View>
            {lesson.exercises.length === 0 && (
              <Card><Text style={styles.tip}>Bu darsda mashq mavjud emas</Text></Card>
            )}
            {lesson.exercises.map((ex) => (
              <Card key={ex.id} style={{ marginBottom: spacing.md }}>
                <Text style={styles.exTitle}>{ex.title}</Text>
                <Text style={styles.exDesc}>{ex.description}</Text>
                <Text style={styles.exMeta}>{ex.items.length} ta savol</Text>
                <Button
                  title={`▶ ${uz.lessons.startLesson}`}
                  onPress={() => navigation.navigate('Exercise', { lessonId, exerciseId: ex.id })}
                  style={{ marginTop: spacing.md }}
                />
              </Card>
            ))}
          </View>
        )}

        {section === 'test' && (
          <View>
            <Card>
              <Text style={styles.testTitle}>{uz.test.title}</Text>
              <Text style={styles.testDesc}>{uz.test.description}</Text>
              {(lesson.test || []).length > 0 ? (
                <>
                  <Text style={styles.testMeta}>{lesson.test!.length} ta savol</Text>
                  {lessonProgress?.testScore !== undefined && (
                    <Text style={styles.testScore}>{uz.test.yourScore}: {lessonProgress.testScore}%</Text>
                  )}
                  <Button
                    title={lessonProgress?.testCompleted ? uz.test.retake : uz.test.start}
                    onPress={() => navigation.navigate('Test', { lessonId })}
                    style={{ marginTop: spacing.md }}
                  />
                </>
              ) : (
                <Text style={styles.tip}>Bu darsda test mavjud emas</Text>
              )}
            </Card>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', padding: spacing.lg, paddingBottom: spacing.md, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.card },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 28, color: colors.primary },
  headerTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  headerAr: { fontSize: 16, color: colors.primaryDark, marginTop: 2, textAlign: 'right', writingDirection: 'rtl' },
  tabs: { flexDirection: 'row', backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: { flex: 1, padding: spacing.md, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: colors.primary },
  tabText: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  tabTextActive: { color: colors.primary, fontWeight: '700' },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  lessonHeader: { fontSize: 22, color: colors.primaryDark, textAlign: 'right', writingDirection: 'rtl', marginBottom: spacing.md },
  metaRow: { fontSize: 14, color: colors.textSecondary, marginBottom: 4 },
  grammarBox: { marginTop: spacing.md, padding: spacing.md, backgroundColor: '#fffbe7', borderRadius: radius.md, borderLeftWidth: 3, borderLeftColor: colors.accent },
  grammarTitle: { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  grammarText: { fontSize: 13, color: colors.textSecondary, lineHeight: 19 },
  sectionLabel: { fontSize: 12, color: colors.primary, fontWeight: '600', marginBottom: spacing.sm, textTransform: 'uppercase', letterSpacing: 1 },
  readBtns: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  toggleRow: { marginTop: spacing.md, alignItems: 'center' },
  toggleText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  translit: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic', marginTop: 4 },
  translation: { fontSize: 14, color: colors.text, marginTop: 4 },
  tip: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.md, textAlign: 'center' },
  vocabRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  learnedBadge: { color: colors.success, fontSize: 22, fontWeight: '700' },
  extraInfo: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  markBtn: { marginTop: spacing.md, padding: spacing.sm, backgroundColor: '#e8f5e9', borderRadius: radius.md, alignItems: 'center' },
  markBtnText: { color: colors.success, fontWeight: '700' },
  exTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  exDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  exMeta: { fontSize: 12, color: colors.textMuted, marginTop: spacing.xs },
  testTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  testDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  testMeta: { fontSize: 12, color: colors.textMuted, marginTop: spacing.xs },
  testScore: { fontSize: 16, color: colors.primary, fontWeight: '700', marginTop: spacing.md },
});
