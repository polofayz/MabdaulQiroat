import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';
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

export function FlashcardsScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const lesson = allLessons.find((l) => l.id === lessonId);
  const markVocab = useProgressStore((s) => s.markVocabularyLearned);

  const cards = useMemo(() => lesson?.vocabulary || [], [lessonId]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knewCount, setKnewCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const flipAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (cards[index]) {
      setTimeout(() => speakArabic(cards[index].arabic), 200);
    }
  }, [index]);

  if (!lesson) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.errorText}>Dars topilmadi</Text>
      </SafeAreaView>
    );
  }

  if (cards.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.errorText}>Bu darsda lug\'at yo\'q</Text>
        <Button title={uz.flashcards.backToLessons} onPress={() => navigation.goBack()} style={{ margin: spacing.lg }} />
      </SafeAreaView>
    );
  }

  if (finished) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.finishedContainer}>
          <Text style={styles.finishedEmoji}>🎉</Text>
          <Text style={styles.finishedTitle}>{uz.flashcards.finished}</Text>
          <Text style={styles.finishedDesc}>{uz.flashcards.finishedDesc}</Text>
          <Text style={styles.finishedStats}>{knewCount} / {cards.length}</Text>
          <Button title={uz.flashcards.restart} onPress={() => { setIndex(0); setKnewCount(0); setFinished(false); setFlipped(false); }} style={{ marginTop: spacing.lg }} />
          <Button title={uz.flashcards.backToLessons} variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  const card = cards[index];

  const flip = () => {
    Animated.timing(flipAnim, {
      toValue: flipped ? 0 : 1,
      duration: 300,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
    setFlipped((f) => !f);
    Haptics.selectionAsync().catch(() => {});
  };

  const handleAnswer = (knew: boolean) => {
    Haptics.impactAsync(knew ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (knew) {
      setKnewCount((c) => c + 1);
      markVocab(lessonId, card.id);
    }
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
      flipAnim.setValue(0);
    } else {
      setFinished(true);
    }
  };

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.counter}>{uz.flashcards.progress} {index + 1} {uz.flashcards.of} {cards.length}</Text>
        <View style={{ width: 30 }} />
      </View>

      <View style={styles.progressWrap}>
        <ProgressBar value={(index + 1) / cards.length} />
      </View>

      <TouchableOpacity activeOpacity={0.95} onPress={flip} style={styles.cardWrapper}>
        <Animated.View style={[styles.card, styles.cardFront, { transform: [{ rotateY: frontInterpolate }] }]}>
          <Text style={styles.cardLabel}>{uz.vocabulary.arabic}</Text>
          <ArabicText text={card.arabic} size="xl" align="center" />
          <Text style={styles.cardHint}>👆 {uz.flashcards.flip}</Text>
          <TouchableOpacity onPress={() => speakArabic(card.arabic)} style={styles.soundBtn}>
            <Text style={{ fontSize: 24 }}>🔊</Text>
          </TouchableOpacity>
        </Animated.View>
        <Animated.View style={[styles.card, styles.cardBack, { transform: [{ rotateY: backInterpolate }] }]}>
          <Text style={styles.cardLabel}>{uz.vocabulary.translation}</Text>
          <Text style={styles.translation}>{card.translation}</Text>
          <Text style={styles.translit}>{card.transliteration}</Text>
          {card.arabicPlural && (
            <Text style={styles.extraInfo}>Ko\'plik: {card.arabicPlural}</Text>
          )}
        </Animated.View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionBtn, styles.btnRed]} onPress={() => handleAnswer(false)}>
          <Text style={styles.actionEmoji}>✕</Text>
          <Text style={styles.actionLabel}>{uz.flashcards.didntKnow}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.btnGreen]} onPress={() => handleAnswer(true)}>
          <Text style={styles.actionEmoji}>✓</Text>
          <Text style={styles.actionLabel}>{uz.flashcards.knewIt}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg },
  closeBtn: { fontSize: 22, color: colors.textSecondary, width: 30 },
  counter: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  progressWrap: { paddingHorizontal: spacing.lg },
  cardWrapper: { flex: 1, margin: spacing.lg, alignItems: 'center', justifyContent: 'center' },
  card: {
    position: 'absolute',
    width: '100%',
    minHeight: 320,
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    backfaceVisibility: 'hidden',
  },
  cardFront: { backgroundColor: colors.arabicBg },
  cardBack: { backgroundColor: '#fff' },
  cardLabel: { fontSize: 11, color: colors.primary, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '700', position: 'absolute', top: spacing.md },
  cardHint: { fontSize: 12, color: colors.textMuted, position: 'absolute', bottom: spacing.lg },
  soundBtn: { position: 'absolute', top: spacing.lg, right: spacing.lg, padding: spacing.sm },
  translation: { fontSize: 28, fontWeight: '700', color: colors.text, textAlign: 'center' },
  translit: { fontSize: 16, color: colors.textSecondary, fontStyle: 'italic', marginTop: spacing.sm },
  extraInfo: { fontSize: 14, color: colors.textMuted, marginTop: spacing.md, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: spacing.md, padding: spacing.lg },
  actionBtn: { flex: 1, padding: spacing.lg, borderRadius: radius.lg, alignItems: 'center' },
  btnRed: { backgroundColor: '#ffebee', borderWidth: 2, borderColor: colors.error },
  btnGreen: { backgroundColor: '#e8f5e9', borderWidth: 2, borderColor: colors.success },
  actionEmoji: { fontSize: 32, marginBottom: spacing.xs },
  actionLabel: { fontSize: 13, fontWeight: '700', color: colors.text },
  finishedContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  finishedEmoji: { fontSize: 80 },
  finishedTitle: { fontSize: 28, fontWeight: '700', marginTop: spacing.lg, color: colors.text },
  finishedDesc: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
  finishedStats: { fontSize: 32, fontWeight: '700', color: colors.primary, marginTop: spacing.lg },
  errorText: { textAlign: 'center', padding: spacing.lg, color: colors.textSecondary },
});
