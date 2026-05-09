import React, { useMemo, useState } from 'react';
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

interface Q {
  id: string;
  question: string;
  correctAnswer: string;
  options: string[];
  isArabic: boolean;
}

export function RandomTestScreen({ navigation }: any) {
  const recordAnswer = useProgressStore((s) => s.recordAnswer);

  const questions = useMemo(() => {
    const allVocab = allLessons.flatMap((l) => l.vocabulary);
    const pool = allVocab.filter((v) => v.translation && v.arabic);
    // Pick 10 random
    const picked: Q[] = [];
    const used = new Set<string>();
    while (picked.length < 10 && used.size < pool.length) {
      const i = Math.floor(Math.random() * pool.length);
      const v = pool[i];
      if (used.has(v.id)) continue;
      used.add(v.id);
      const arabicMode = picked.length % 2 === 0;
      const correct = arabicMode ? v.translation : v.arabic;
      const others = pool
        .filter((x) => x.id !== v.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((x) => arabicMode ? x.translation : x.arabic);
      const options = [correct, ...others].sort(() => Math.random() - 0.5);
      picked.push({
        id: v.id + '-' + picked.length,
        question: arabicMode ? v.arabic : v.translation,
        correctAnswer: correct,
        options,
        isArabic: !arabicMode,
      });
    }
    return picked;
  }, []);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) {
    return <View style={styles.center}><Text>Lug\'at topilmadi</Text></View>;
  }

  const q = questions[index];

  const onSelect = (opt: string) => {
    if (revealed) return;
    setSelected(opt);
    setRevealed(true);
    const correct = opt === q.correctAnswer;
    if (correct) setScore((s) => s + 1);
    recordAnswer(correct);
    Haptics.notificationAsync(correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
  };

  const next = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.bigEmoji}>{pct >= 80 ? '🏆' : pct >= 60 ? '👏' : '📚'}</Text>
          <Text style={styles.bigTitle}>{pct >= 80 ? uz.test.excellent : pct >= 60 ? uz.test.good : uz.test.needsPractice}</Text>
          <Text style={styles.bigScore}>{pct}%</Text>
          <Text style={styles.bigSub}>{score} / {questions.length}</Text>
          <Button title={uz.test.retake} onPress={() => navigation.replace('RandomTest')} style={{ marginTop: spacing.lg }} />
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
        <Text style={styles.title}>{uz.home.randomTest}</Text>
        <Text style={styles.scoreText}>⭐ {score}</Text>
      </View>
      <View style={{ paddingHorizontal: spacing.lg }}>
        <ProgressBar value={(index + 1) / questions.length} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.questionCard}>
          <Text style={styles.qLabel}>{q.isArabic ? 'O\'zbekcha tarjimasini tanlang' : 'Arabcha shaklini tanlang'}</Text>
          {!q.isArabic ? (
            <ArabicText text={q.question} size="xl" align="center" speakable />
          ) : (
            <Text style={styles.qText}>{q.question}</Text>
          )}
          {!q.isArabic && (
            <TouchableOpacity onPress={() => speakArabic(q.question)} style={styles.listenBtn}>
              <Text style={styles.listenBtnText}>🔊</Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.options}>
          {q.options.map((opt, i) => {
            const isSelected = selected === opt;
            const isCorrect = opt === q.correctAnswer;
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
  scoreText: { fontSize: 14, fontWeight: '700', color: colors.primary, width: 40, textAlign: 'right' },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  questionCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, alignItems: 'center', marginBottom: spacing.lg },
  qLabel: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md, textTransform: 'uppercase' },
  qText: { fontSize: 22, color: colors.text, textAlign: 'center', fontWeight: '600' },
  listenBtn: { marginTop: spacing.md },
  listenBtnText: { fontSize: 24 },
  options: { gap: spacing.md },
  option: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, borderWidth: 2, borderColor: colors.border },
  optionSelected: { borderColor: colors.primary, backgroundColor: '#e8f5e9' },
  optionCorrect: { borderColor: colors.success, backgroundColor: '#e8f5e9' },
  optionWrong: { borderColor: colors.error, backgroundColor: '#ffebee' },
  optText: { fontSize: 16, color: colors.text },
  bottomBar: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.card },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  bigEmoji: { fontSize: 80 },
  bigTitle: { fontSize: 28, fontWeight: '700', marginTop: spacing.md, color: colors.text },
  bigScore: { fontSize: 56, fontWeight: '700', color: colors.primary, marginTop: spacing.md },
  bigSub: { fontSize: 16, color: colors.textSecondary },
});
