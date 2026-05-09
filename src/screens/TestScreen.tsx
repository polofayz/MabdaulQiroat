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

export function TestScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const lesson = allLessons.find((l) => l.id === lessonId)!;
  const test = lesson.test || [];
  const setScore = useProgressStore((s) => s.setTestScore);
  const recordAnswer = useProgressStore((s) => s.recordAnswer);
  const markComplete = useProgressStore((s) => s.markLessonCompleted);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<{ questionId: string; correct: boolean }>>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  if (test.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.text}>Bu darsda test yo\'q</Text>
          <Button title={uz.test.backToLessons} onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }} />
        </View>
      </SafeAreaView>
    );
  }

  const item = test[index];
  const isArabicQ = /[؀-ۿ]/.test(item.question);

  const onSelect = (option: string) => {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
    const correct = option === item.correctAnswer;
    recordAnswer(correct);
    setAnswers((a) => [...a, { questionId: item.id, correct }]);
    Haptics.notificationAsync(correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
  };

  const next = () => {
    if (index < test.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      const correctCount = answers.filter((a) => a.correct).length;
      const pct = Math.round((correctCount / test.length) * 100);
      setScore(lessonId, pct);
      if (pct >= 70) markComplete(lessonId);
      setFinished(true);
    }
  };

  if (finished) {
    const correctCount = answers.filter((a) => a.correct).length;
    const pct = Math.round((correctCount / test.length) * 100);
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.bigEmoji}>{pct >= 80 ? '🏆' : pct >= 60 ? '👏' : '📚'}</Text>
          <Text style={styles.bigTitle}>
            {pct >= 80 ? uz.test.excellent : pct >= 60 ? uz.test.good : uz.test.needsPractice}
          </Text>
          <Text style={styles.bigScore}>{pct}%</Text>
          <Text style={styles.bigSub}>{correctCount} / {test.length} {uz.profile.correctAnswers.toLowerCase()}</Text>

          <View style={{ marginTop: spacing.xl, width: '100%' }}>
            <Button title={uz.test.retake} onPress={() => { setIndex(0); setAnswers([]); setSelected(null); setRevealed(false); setFinished(false); }} />
            <Button title={uz.test.backToLessons} variant="outline" onPress={() => navigation.popToTop?.() || navigation.goBack()} style={{ marginTop: spacing.md }} />
          </View>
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
        <Text style={styles.title}>{uz.test.title}</Text>
        <Text style={styles.counter}>{index + 1}/{test.length}</Text>
      </View>
      <View style={styles.progressWrap}>
        <ProgressBar value={(index + 1) / test.length} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.questionCard}>
          {isArabicQ ? (
            <>
              <ArabicText text={item.question} size="xl" align="center" speakable />
              <TouchableOpacity onPress={() => speakArabic(item.question)} style={styles.listenBtn}>
                <Text style={styles.listenBtnText}>🔊 Tinglash</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.qText}>{item.question}</Text>
          )}
        </View>

        <View style={styles.options}>
          {item.options.map((opt, i) => {
            const isSelected = selected === opt;
            const isCorrect = opt === item.correctAnswer;
            const showCorrect = revealed && isCorrect;
            const showWrong = revealed && isSelected && !isCorrect;
            const isArabicOpt = /[؀-ۿ]/.test(opt);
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
                {isArabicOpt ? <ArabicText text={opt} size="md" align="right" /> : <Text style={styles.optText}>{opt}</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {revealed && item.explanation && (
          <View style={styles.explanation}>
            <Text style={styles.explanationText}>💡 {item.explanation}</Text>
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
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  counter: { fontSize: 14, color: colors.textSecondary, fontWeight: '600', width: 40, textAlign: 'right' },
  progressWrap: { paddingHorizontal: spacing.lg },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  questionCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, alignItems: 'center', marginBottom: spacing.lg },
  listenBtn: { marginTop: spacing.md, padding: spacing.sm, backgroundColor: colors.background, borderRadius: radius.md },
  listenBtnText: { color: colors.primary, fontWeight: '600' },
  qText: { fontSize: 22, color: colors.text, textAlign: 'center', fontWeight: '600' },
  options: { gap: spacing.md },
  option: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, borderWidth: 2, borderColor: colors.border },
  optionSelected: { borderColor: colors.primary, backgroundColor: '#e8f5e9' },
  optionCorrect: { borderColor: colors.success, backgroundColor: '#e8f5e9' },
  optionWrong: { borderColor: colors.error, backgroundColor: '#ffebee' },
  optText: { fontSize: 16, color: colors.text },
  explanation: { marginTop: spacing.md, padding: spacing.md, backgroundColor: '#fff8e1', borderRadius: radius.md, borderLeftWidth: 3, borderLeftColor: colors.accent },
  explanationText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  bottomBar: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.card },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  text: { color: colors.textSecondary },
  bigEmoji: { fontSize: 80 },
  bigTitle: { fontSize: 28, fontWeight: '700', marginTop: spacing.md, color: colors.text },
  bigScore: { fontSize: 56, fontWeight: '700', color: colors.primary, marginTop: spacing.md },
  bigSub: { fontSize: 16, color: colors.textSecondary, marginTop: spacing.xs },
});
