import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { allLessons } from '../data/lessons';
import { ArabicText } from '../components/ArabicText';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { useProgressStore } from '../store/progressStore';
import { speakArabic } from '../utils/speech';

export function ExerciseScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const exerciseId: string = route.params.exerciseId;
  const lesson = allLessons.find((l) => l.id === lessonId)!;
  const exercise = lesson.exercises.find((e) => e.id === exerciseId)!;
  const recordAnswer = useProgressStore((s) => s.recordAnswer);
  const markExercise = useProgressStore((s) => s.markExerciseCompleted);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!exercise) return null;
  const item = exercise.items[index];

  const isArabicQuestion = /[؀-ۿ]/.test(item.question);

  const onSelect = (option: string) => {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
    const correct = option === item.correctAnswer;
    if (correct) setScore((s) => s + 1);
    recordAnswer(correct);
    Haptics.notificationAsync(correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
  };

  const next = () => {
    if (index < exercise.items.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      markExercise(lessonId, exerciseId);
      setFinished(true);
    }
  };

  if (finished) {
    const pct = Math.round((score / exercise.items.length) * 100);
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.finishedContainer}>
          <Text style={styles.finishedEmoji}>{pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '💪'}</Text>
          <Text style={styles.finishedTitle}>
            {pct >= 80 ? uz.test.excellent : pct >= 60 ? uz.test.good : uz.test.needsPractice}
          </Text>
          <Text style={styles.finishedScore}>{score} / {exercise.items.length}</Text>
          <Text style={styles.finishedPct}>{pct}%</Text>
          <Button title="Yana mashq" onPress={() => { setIndex(0); setScore(0); setFinished(false); setSelected(null); setRevealed(false); }} style={{ marginTop: spacing.lg }} />
          <Button title={uz.test.backToLessons} variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.counter}>{uz.test.question} {index + 1} / {exercise.items.length}</Text>
        <Text style={styles.scoreText}>⭐ {score}</Text>
      </View>
      <View style={styles.progressWrap}>
        <ProgressBar value={(index + 1) / exercise.items.length} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.questionLabel}>{exercise.description}</Text>
          {isArabicQuestion ? (
            <ArabicText text={item.question} size="xl" align="center" speakable />
          ) : (
            <Text style={styles.questionText}>{item.question}</Text>
          )}
          {isArabicQuestion && (
            <TouchableOpacity onPress={() => speakArabic(item.question)} style={styles.listenBtn}>
              <Text style={styles.listenBtnText}>🔊 Tinglash</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.options}>
          {(item.options || []).map((opt, i) => {
            const isSelected = selected === opt;
            const isCorrect = opt === item.correctAnswer;
            const showCorrect = revealed && isCorrect;
            const showWrong = revealed && isSelected && !isCorrect;
            const isArabicOption = /[؀-ۿ]/.test(opt);
            return (
              <TouchableOpacity
                key={`${opt}-${i}`}
                onPress={() => onSelect(opt)}
                disabled={revealed}
                style={[
                  styles.option,
                  isSelected && !revealed && styles.optionSelected,
                  showCorrect && styles.optionCorrect,
                  showWrong && styles.optionWrong,
                ]}
              >
                {isArabicOption ? (
                  <ArabicText text={opt} size="md" align="right" />
                ) : (
                  <Text style={styles.optionText}>{opt}</Text>
                )}
                {showCorrect && <Text style={styles.optionMark}>✓</Text>}
                {showWrong && <Text style={styles.optionMark}>✕</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {revealed && (
          <View style={[styles.feedback, selected === item.correctAnswer ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>
              {selected === item.correctAnswer ? `✓ ${uz.exercises.correct}` : `✕ ${uz.exercises.incorrect}`}
            </Text>
            {selected !== item.correctAnswer && (
              <Text style={styles.feedbackText}>{uz.exercises.correctAnswer}: {item.correctAnswer}</Text>
            )}
            {item.explanation && <Text style={styles.feedbackText}>{item.explanation}</Text>}
          </View>
        )}
      </ScrollView>

      {revealed && (
        <View style={styles.bottomBar}>
          <Button title={uz.exercises.next + ' →'} onPress={next} size="lg" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg },
  closeBtn: { fontSize: 22, color: colors.textSecondary, width: 40 },
  counter: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  scoreText: { fontSize: 14, fontWeight: '700', color: colors.primary, width: 40, textAlign: 'right' },
  progressWrap: { paddingHorizontal: spacing.lg },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  questionCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, alignItems: 'center', marginBottom: spacing.lg },
  questionLabel: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md, textTransform: 'uppercase', letterSpacing: 1 },
  questionText: { fontSize: 22, color: colors.text, textAlign: 'center', fontWeight: '600', lineHeight: 32 },
  listenBtn: { marginTop: spacing.md, padding: spacing.sm, backgroundColor: colors.background, borderRadius: radius.md },
  listenBtnText: { color: colors.primary, fontWeight: '600' },
  options: { gap: spacing.md },
  option: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, borderWidth: 2, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  optionSelected: { borderColor: colors.primary, backgroundColor: '#e8f5e9' },
  optionCorrect: { borderColor: colors.success, backgroundColor: '#e8f5e9' },
  optionWrong: { borderColor: colors.error, backgroundColor: '#ffebee' },
  optionText: { fontSize: 16, color: colors.text, flex: 1 },
  optionMark: { fontSize: 20, fontWeight: '700' },
  feedback: { marginTop: spacing.lg, padding: spacing.lg, borderRadius: radius.md, borderWidth: 1 },
  feedbackOk: { backgroundColor: '#e8f5e9', borderColor: colors.success },
  feedbackBad: { backgroundColor: '#ffebee', borderColor: colors.error },
  feedbackTitle: { fontSize: 16, fontWeight: '700', marginBottom: spacing.xs, color: colors.text },
  feedbackText: { fontSize: 14, color: colors.textSecondary },
  bottomBar: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.card },
  finishedContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  finishedEmoji: { fontSize: 80 },
  finishedTitle: { fontSize: 28, fontWeight: '700', marginTop: spacing.md, color: colors.text },
  finishedScore: { fontSize: 36, fontWeight: '700', color: colors.primary, marginTop: spacing.md },
  finishedPct: { fontSize: 18, color: colors.textSecondary, marginTop: 4 },
});
