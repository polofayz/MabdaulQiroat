import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { allLessons } from '../data/lessons';
import { ArabicText } from '../components/ArabicText';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { useProgressStore } from '../store/progressStore';
import { speakArabic, stopSpeech } from '../utils/speech';
import { playCorrect, playWrong } from '../utils/sounds';
import {
  isVoiceAvailable,
  startVoiceRecognition,
  stopVoiceRecognition,
  cancelVoiceRecognition,
  pronunciationMatches,
} from '../utils/voice';

type Stage = 'listen' | 'translate' | 'pronounce';

export function FlashcardsScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const lesson = allLessons.find((l) => l.id === lessonId);
  const markVocab = useProgressStore((s) => s.markVocabularyLearned);

  const cards = useMemo(() => lesson?.vocabulary || [], [lessonId]);
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState<Stage>('listen');
  const [flipped, setFlipped] = useState(false);
  const [knewCount, setKnewCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Pronunciation stage state
  const [recording, setRecording] = useState(false);
  const [recognised, setRecognised] = useState<string>('');
  const [pronOk, setPronOk] = useState<boolean | null>(null);
  const [voiceErr, setVoiceErr] = useState<string | null>(null);
  const voiceAvailable = useRef(isVoiceAvailable()).current;

  const flipAnim = useState(new Animated.Value(0))[0];
  const micScale = useRef(new Animated.Value(1)).current;

  // Speak the Arabic word immediately when card appears (on listen stage)
  useEffect(() => {
    if (cards[index] && stage === 'listen') {
      speakArabic(cards[index].arabic);
    }
    return () => {
      stopSpeech();
    };
  }, [index, stage]);

  // Cleanup voice on unmount
  useEffect(() => {
    return () => {
      cancelVoiceRecognition();
      stopSpeech();
    };
  }, []);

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
        <Text style={styles.errorText}>Bu darsda lug'at yo'q</Text>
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
          <Button
            title={uz.flashcards.restart}
            onPress={() => {
              setIndex(0); setKnewCount(0); setFinished(false); setFlipped(false); setStage('listen');
              resetPronunciation();
            }}
            style={{ marginTop: spacing.lg }}
          />
          <Button title={uz.flashcards.backToLessons} variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  const card = cards[index];

  const resetPronunciation = () => {
    setRecognised('');
    setPronOk(null);
    setVoiceErr(null);
    setRecording(false);
  };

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

  const goToNextCard = (knew: boolean) => {
    if (knew) {
      setKnewCount((c) => c + 1);
      markVocab(lessonId, card.id);
    }
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
      flipAnim.setValue(0);
      setStage('listen');
      resetPronunciation();
    } else {
      setFinished(true);
    }
  };

  // Stage 2: translate -> answer correctness
  const handleAnswer = (knew: boolean) => {
    Haptics.impactAsync(knew ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (knew) {
      playCorrect();
      // Move to pronunciation stage on correct answer
      setStage('pronounce');
      resetPronunciation();
    } else {
      playWrong();
      // Wrong: skip pronunciation, advance to next card
      goToNextCard(false);
    }
  };

  // Stage 3: pronunciation
  const onMicPressIn = async () => {
    if (!voiceAvailable) {
      setVoiceErr(uz.flashcards.micUnavailable);
      return;
    }
    resetPronunciation();
    setRecording(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    Animated.spring(micScale, { toValue: 1.2, useNativeDriver: true }).start();
    const ok = await startVoiceRecognition('ar-SA', {
      onResult: (text) => {
        setRecognised(text);
        const matched = pronunciationMatches(text, card.arabic);
        setPronOk(matched);
        if (matched) {
          playCorrect();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        } else {
          playWrong();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
        }
      },
      onPartial: (text) => setRecognised(text),
      onError: (err) => {
        setVoiceErr(err === 'unavailable' ? uz.flashcards.micUnavailable : err);
        setRecording(false);
        Animated.spring(micScale, { toValue: 1, useNativeDriver: true }).start();
      },
      onEnd: () => {
        setRecording(false);
        Animated.spring(micScale, { toValue: 1, useNativeDriver: true }).start();
      },
    });
    if (!ok) {
      setRecording(false);
      Animated.spring(micScale, { toValue: 1, useNativeDriver: true }).start();
    }
  };

  const onMicPressOut = async () => {
    if (!recording) return;
    await stopVoiceRecognition();
    setRecording(false);
    Animated.spring(micScale, { toValue: 1, useNativeDriver: true }).start();
  };

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  const stageLabel =
    stage === 'listen' ? `1. ${uz.flashcards.stage1}` :
    stage === 'translate' ? `2. ${uz.flashcards.stage2}` :
    `3. ${uz.flashcards.stage3}`;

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
        <Text style={styles.stageLabel}>{stageLabel}</Text>
      </View>

      {stage !== 'pronounce' ? (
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
            {card.arabicPlural ? (
              <Text style={styles.extraInfo}>Ko'plik: {card.arabicPlural}</Text>
            ) : null}
          </Animated.View>
        </TouchableOpacity>
      ) : (
        <View style={styles.cardWrapper}>
          <View style={[styles.card, styles.cardFront, styles.pronounceCard]}>
            <Text style={styles.cardLabel}>{uz.flashcards.pronounceWord}</Text>
            <ArabicText text={card.arabic} size="xl" align="center" />
            <TouchableOpacity onPress={() => speakArabic(card.arabic, { slow: true })} style={styles.soundBtn}>
              <Text style={{ fontSize: 24 }}>🔊</Text>
            </TouchableOpacity>

            <View style={styles.pronStatus}>
              {recording ? (
                <Text style={styles.listening}>{uz.flashcards.listening}</Text>
              ) : recognised ? (
                <>
                  <Text style={styles.cardLabel}>{uz.flashcards.youSaid}</Text>
                  <Text style={styles.recognisedText}>{recognised}</Text>
                </>
              ) : null}
              {pronOk === true && <Text style={styles.pronOk}>✓ {uz.flashcards.pronunciationOk}</Text>}
              {pronOk === false && <Text style={styles.pronWrong}>✕ {uz.flashcards.pronunciationWrong}</Text>}
              {voiceErr && <Text style={styles.errSmall}>{voiceErr}</Text>}
            </View>
          </View>
        </View>
      )}

      {stage === 'listen' && (
        <View style={styles.actions}>
          <Button
            title={uz.flashcards.next + ' →'}
            onPress={() => { stopSpeech(); setStage('translate'); flipAnim.setValue(0); setFlipped(false); }}
            style={{ flex: 1 }}
          />
        </View>
      )}

      {stage === 'translate' && (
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
      )}

      {stage === 'pronounce' && (
        <View style={styles.pronActions}>
          <Pressable
            onPressIn={onMicPressIn}
            onPressOut={onMicPressOut}
            disabled={!voiceAvailable}
            style={({ pressed }) => [
              styles.micBtnWrap,
              !voiceAvailable && { opacity: 0.4 },
            ]}
          >
            <Animated.View
              style={[
                styles.micBtn,
                recording && styles.micBtnRecording,
                { transform: [{ scale: micScale }] },
              ]}
            >
              <Text style={styles.micIcon}>🎙️</Text>
            </Animated.View>
          </Pressable>
          <Text style={styles.holdHint}>{recording ? uz.flashcards.listening : uz.flashcards.holdToSpeak}</Text>
          <View style={styles.pronButtonsRow}>
            {!voiceAvailable && (
              <Button
                title={uz.flashcards.skipPronunciation + ' →'}
                variant="outline"
                onPress={() => goToNextCard(true)}
                style={{ flex: 1 }}
              />
            )}
            {voiceAvailable && pronOk === false && (
              <Button
                title={uz.flashcards.tryAgain}
                variant="outline"
                onPress={resetPronunciation}
                style={{ flex: 1 }}
              />
            )}
            {voiceAvailable && pronOk === true && (
              <Button
                title={uz.flashcards.next + ' →'}
                onPress={() => goToNextCard(true)}
                style={{ flex: 1 }}
              />
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg },
  closeBtn: { fontSize: 22, color: colors.textSecondary, width: 30 },
  counter: { fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
  progressWrap: { paddingHorizontal: spacing.lg },
  stageLabel: { marginTop: spacing.sm, fontSize: 12, color: colors.primary, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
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
  pronounceCard: { position: 'relative' },
  cardFront: { backgroundColor: colors.arabicBg },
  cardBack: { backgroundColor: '#fff' },
  cardLabel: { fontSize: 11, color: colors.primary, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '700', marginBottom: spacing.sm },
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

  // Pronunciation stage
  pronActions: { padding: spacing.lg, alignItems: 'center' },
  micBtnWrap: { alignItems: 'center', justifyContent: 'center' },
  micBtn: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  micBtnRecording: { backgroundColor: colors.error },
  micIcon: { fontSize: 42 },
  holdHint: { marginTop: spacing.md, fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  pronButtonsRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg, width: '100%' },
  pronStatus: { marginTop: spacing.lg, alignItems: 'center' },
  listening: { fontSize: 14, color: colors.primary, fontWeight: '700' },
  recognisedText: { fontSize: 22, color: colors.text, marginTop: spacing.xs, textAlign: 'center' },
  pronOk: { fontSize: 16, fontWeight: '700', color: colors.success, marginTop: spacing.sm },
  pronWrong: { fontSize: 16, fontWeight: '700', color: colors.error, marginTop: spacing.sm },
  errSmall: { fontSize: 12, color: colors.error, marginTop: spacing.sm, textAlign: 'center' },
});
