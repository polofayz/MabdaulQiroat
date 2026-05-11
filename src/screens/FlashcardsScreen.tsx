import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, spacing, radius } from '../theme/colors';
import { uz } from '../locales/uz';
import { allLessons } from '../data/lessons';
import { Vocabulary, WordType } from '../data/types';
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

type Phase = 'learn' | 'goodjob' | 'choose' | 'build' | 'pronounce' | 'done';

// ---- Arabic helpers ----
const ARABIC_DIACRITICS = /[ً-ٰٟـ]/g;
const ARABIC_POOL = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');

function stripDiacritics(s: string) {
  return s.replace(ARABIC_DIACRITICS, '');
}

function getLetters(arabic: string): string[] {
  return stripDiacritics(arabic).replace(/\s+/g, '').split('');
}

function shuffle<T>(arr: T[]): T[] {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

type Token = { id: number; ch: string };

function buildPool(arabic: string, extras = 2): Token[] {
  const letters = getLetters(arabic);
  const used = new Set<string>(letters);
  const distractors: string[] = [];
  for (let i = 0; i < extras; i++) {
    let candidate = '';
    let attempts = 0;
    do {
      candidate = ARABIC_POOL[Math.floor(Math.random() * ARABIC_POOL.length)];
      attempts++;
    } while (used.has(candidate) && attempts < 20);
    distractors.push(candidate);
    used.add(candidate);
  }
  return shuffle([...letters, ...distractors]).map((ch, id) => ({ id, ch }));
}

function typeToEmoji(t: WordType | undefined): string {
  switch (t) {
    case 'noun': return '🏷️';
    case 'verb': return '⚡';
    case 'adjective': return '✨';
    case 'adverb': return '⏱️';
    case 'pronoun': return '👤';
    case 'particle': return '🔗';
    default: return '📖';
  }
}

// ===========================================================================

export function FlashcardsScreen({ navigation, route }: any) {
  const lessonId: number = route.params.lessonId;
  const lesson = allLessons.find((l) => l.id === lessonId);
  const markVocab = useProgressStore((s) => s.markVocabularyLearned);

  const cards: Vocabulary[] = useMemo(() => lesson?.vocabulary || [], [lessonId]);

  const [phase, setPhase] = useState<Phase>('learn');
  // LEARN
  const [learnIndex, setLearnIndex] = useState(0);
  // CHOOSE
  const [chooseIndex, setChooseIndex] = useState(0);
  const [chooseCorrect, setChooseCorrect] = useState(0);
  // BUILD
  const [buildIndex, setBuildIndex] = useState(0);
  const [buildCorrect, setBuildCorrect] = useState(0);
  // PRONOUNCE
  const [pronounceIndex, setPronounceIndex] = useState(0);
  const [pronounceCorrect, setPronounceCorrect] = useState(0);

  // Speak current learn card immediately
  useEffect(() => {
    if (phase === 'learn' && cards[learnIndex]) {
      speakArabic(cards[learnIndex].arabic);
    }
    return () => stopSpeech();
  }, [phase, learnIndex]);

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

  // ----- progress + header -----
  let progressValue = 0;
  let progressText = '';
  let phaseLabel = '';
  switch (phase) {
    case 'learn':
      progressValue = (learnIndex + 1) / cards.length;
      progressText = `${learnIndex + 1} / ${cards.length}`;
      phaseLabel = uz.flashcards.phaseLearn;
      break;
    case 'goodjob':
      progressValue = 1;
      progressText = '';
      phaseLabel = '';
      break;
    case 'choose':
      progressValue = (chooseIndex + 1) / cards.length;
      progressText = `${chooseIndex + 1} / ${cards.length}`;
      phaseLabel = uz.flashcards.phaseChoose;
      break;
    case 'build':
      progressValue = (buildIndex + 1) / cards.length;
      progressText = `${buildIndex + 1} / ${cards.length}`;
      phaseLabel = uz.flashcards.phaseBuild;
      break;
    case 'pronounce':
      progressValue = (pronounceIndex + 1) / cards.length;
      progressText = `${pronounceIndex + 1} / ${cards.length}`;
      phaseLabel = uz.flashcards.phasePronounce;
      break;
    case 'done':
      progressValue = 1;
      progressText = '';
      phaseLabel = '';
      break;
  }

  // ===== render =====
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.phaseLabel}>{phaseLabel}</Text>
        <Text style={styles.counter}>{progressText}</Text>
      </View>
      <View style={styles.progressWrap}>
        <ProgressBar value={progressValue} />
      </View>

      {phase === 'learn' && (
        <LearnPhase
          card={cards[learnIndex]}
          index={learnIndex}
          total={cards.length}
          onPrev={() => setLearnIndex((i) => Math.max(0, i - 1))}
          onNext={() => {
            if (learnIndex < cards.length - 1) setLearnIndex(learnIndex + 1);
            else setPhase('goodjob');
          }}
        />
      )}

      {phase === 'goodjob' && (
        <GoodJobPhase
          count={cards.length}
          onStart={() => { setChooseIndex(0); setChooseCorrect(0); setPhase('choose'); }}
          onReLearn={() => { setLearnIndex(0); setPhase('learn'); }}
        />
      )}

      {phase === 'choose' && (
        <ChoosePhase
          key={`choose-${chooseIndex}`}
          card={cards[chooseIndex]}
          allCards={cards}
          onCorrect={(firstTry) => {
            if (firstTry) setChooseCorrect((c) => c + 1);
            if (chooseIndex < cards.length - 1) setChooseIndex(chooseIndex + 1);
            else { setBuildIndex(0); setBuildCorrect(0); setPhase('build'); }
          }}
        />
      )}

      {phase === 'build' && (
        <BuildPhase
          key={`build-${buildIndex}`}
          card={cards[buildIndex]}
          onCorrect={(firstTry) => {
            if (firstTry) setBuildCorrect((c) => c + 1);
            markVocab(lessonId, cards[buildIndex].id);
            if (buildIndex < cards.length - 1) setBuildIndex(buildIndex + 1);
            else { setPronounceIndex(0); setPronounceCorrect(0); setPhase('pronounce'); }
          }}
        />
      )}

      {phase === 'pronounce' && (
        <PronouncePhase
          key={`pron-${pronounceIndex}`}
          card={cards[pronounceIndex]}
          onCorrect={(firstTry) => {
            if (firstTry) setPronounceCorrect((c) => c + 1);
            if (pronounceIndex < cards.length - 1) setPronounceIndex(pronounceIndex + 1);
            else setPhase('done');
          }}
          onSkip={() => {
            if (pronounceIndex < cards.length - 1) setPronounceIndex(pronounceIndex + 1);
            else setPhase('done');
          }}
        />
      )}

      {phase === 'done' && (
        <DonePhase
          total={cards.length}
          chooseCorrect={chooseCorrect}
          buildCorrect={buildCorrect}
          pronounceCorrect={pronounceCorrect}
          onRestart={() => {
            setLearnIndex(0); setChooseIndex(0); setBuildIndex(0); setPronounceIndex(0);
            setChooseCorrect(0); setBuildCorrect(0); setPronounceCorrect(0);
            setPhase('learn');
          }}
          onBack={() => navigation.goBack()}
        />
      )}
    </SafeAreaView>
  );
}

// ===========================================================================
// LEARN
// ===========================================================================
function LearnPhase({ card, index, total, onPrev, onNext }: {
  card: Vocabulary; index: number; total: number; onPrev: () => void; onNext: () => void;
}) {
  return (
    <View style={styles.body}>
      <View style={styles.cardBig}>
        <Text style={styles.emoji}>{typeToEmoji(card.type)}</Text>
        <ArabicText text={card.arabic} size="xl" align="center" />
        <Text style={styles.translit}>{card.transliteration}</Text>
        <Text style={styles.translation}>{card.translation}</Text>
        {card.arabicPlural ? <Text style={styles.extraInfo}>Ko'plik: {card.arabicPlural}</Text> : null}
        <TouchableOpacity onPress={() => speakArabic(card.arabic)} style={styles.soundBtn}>
          <Text style={{ fontSize: 26 }}>🔊</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navRow}>
        <TouchableOpacity
          onPress={onPrev}
          disabled={index === 0}
          style={[styles.navBtn, index === 0 && styles.navBtnDisabled]}
        >
          <Text style={styles.navIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.navHint}>{uz.flashcards.learnHint}</Text>
        <TouchableOpacity onPress={onNext} style={styles.navBtn}>
          <Text style={styles.navIcon}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ===========================================================================
// GOOD JOB
// ===========================================================================
function GoodJobPhase({ count, onStart, onReLearn }: {
  count: number; onStart: () => void; onReLearn: () => void;
}) {
  return (
    <View style={styles.centerBody}>
      <Text style={styles.bigEmoji}>🎉</Text>
      <Text style={styles.goodJob}>{uz.flashcards.goodJob}</Text>
      <Text style={styles.goodJobDesc}>{count} {uz.flashcards.youLearned}</Text>
      <Text style={styles.ready}>{uz.flashcards.ready}</Text>
      <Button title={uz.flashcards.startCheck} onPress={onStart} style={{ marginTop: spacing.lg, alignSelf: 'stretch' }} />
      <Button title={uz.flashcards.learnAgain} variant="outline" onPress={onReLearn} style={{ marginTop: spacing.md, alignSelf: 'stretch' }} />
    </View>
  );
}

// ===========================================================================
// CHOOSE — выбрать перевод из 4 вариантов
// ===========================================================================
function ChoosePhase({ card, allCards, onCorrect }: {
  card: Vocabulary; allCards: Vocabulary[]; onCorrect: (firstTry: boolean) => void;
}) {
  const options = useMemo(() => {
    const others = allCards.filter((c) => c.id !== card.id && c.translation && c.translation !== card.translation);
    const wrongs = shuffle(others).slice(0, 3).map((c) => c.translation);
    while (wrongs.length < 3) wrongs.push('—');
    return shuffle([card.translation, ...wrongs]);
  }, [card.id]);

  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => { speakArabic(card.arabic); }, [card.arabic]);

  const onPick = (opt: string) => {
    if (status === 'correct') return;
    if (status === 'wrong') return; // brief lock during reset
    setPicked(opt);
    if (opt === card.translation) {
      setStatus('correct');
      playCorrect();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setTimeout(() => onCorrect(attempts === 0), 900);
    } else {
      setStatus('wrong');
      setAttempts((a) => a + 1);
      playWrong();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setTimeout(() => { setPicked(null); setStatus('idle'); }, 700);
    }
  };

  return (
    <View style={styles.body}>
      <View style={styles.cardBig}>
        <Text style={styles.emoji}>{typeToEmoji(card.type)}</Text>
        <ArabicText text={card.arabic} size="xl" align="center" />
        <TouchableOpacity onPress={() => speakArabic(card.arabic)} style={styles.soundBtn}>
          <Text style={{ fontSize: 26 }}>🔊</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.buildHint}>{uz.flashcards.chooseHint}</Text>

      <View style={styles.optionsCol}>
        {options.map((opt, i) => {
          const isPicked = opt === picked;
          const showCorrect = isPicked && status === 'correct';
          const showWrong = isPicked && status === 'wrong';
          return (
            <TouchableOpacity
              key={`${opt}-${i}`}
              style={[
                styles.optionBtn,
                showCorrect && styles.optionCorrect,
                showWrong && styles.optionWrong,
              ]}
              onPress={() => onPick(opt)}
              disabled={status !== 'idle'}
              activeOpacity={0.75}
            >
              <Text style={[
                styles.optionText,
                (showCorrect || showWrong) && { color: '#fff' },
              ]}>{opt}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ===========================================================================
// BUILD — собрать слово из перемешанных букв
// ===========================================================================
function BuildPhase({ card, onCorrect }: {
  card: Vocabulary; onCorrect: (firstTry: boolean) => void;
}) {
  const target = useMemo(() => getLetters(card.arabic).join(''), [card.arabic]);
  const slotCount = target.length;
  const pool = useMemo(() => buildPool(card.arabic, 2), [card.arabic]);

  const [slots, setSlots] = useState<(number | null)[]>(Array(slotCount).fill(null));
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [attempts, setAttempts] = useState(0);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const usedIds = new Set(slots.filter((x): x is number => x !== null));

  const onTapLetter = (id: number) => {
    if (status !== 'idle') return;
    if (usedIds.has(id)) return;
    const next = [...slots];
    const empty = next.findIndex((s) => s === null);
    if (empty < 0) return;
    next[empty] = id;
    setSlots(next);
    Haptics.selectionAsync().catch(() => {});
    if (next.every((s) => s !== null)) {
      // check
      const guessed = next.map((idx) => pool[idx!].ch).join('');
      if (guessed === target) {
        setStatus('correct');
        playCorrect();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        // Reveal full word audibly only after success.
        setTimeout(() => speakArabic(card.arabic), 400);
        setTimeout(() => onCorrect(attempts === 0), 1500);
      } else {
        setStatus('wrong');
        setAttempts((a) => a + 1);
        playWrong();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
        ]).start();
        setTimeout(() => {
          setSlots(Array(slotCount).fill(null));
          setStatus('idle');
        }, 800);
      }
    }
  };

  const onTapSlot = (slotIdx: number) => {
    if (status !== 'idle') return;
    if (slots[slotIdx] === null) return;
    const next = [...slots];
    next[slotIdx] = null;
    setSlots(next);
    Haptics.selectionAsync().catch(() => {});
  };

  return (
    <View style={styles.body}>
      <View style={styles.cardBig}>
        <Text style={styles.emoji}>{typeToEmoji(card.type)}</Text>
        <Text style={styles.translationBig}>{card.translation}</Text>
      </View>

      <Text style={styles.buildHint}>{uz.flashcards.buildHint}</Text>

      {status === 'correct' ? (
        <View style={styles.fullWordBox}>
          <ArabicText text={card.arabic} size="xl" align="center" />
          <Text style={styles.correctBadge}>✓ {uz.flashcards.correct}</Text>
        </View>
      ) : (
        <Animated.View style={[styles.slotsRow, { transform: [{ translateX: shakeAnim }] }]}>
          {slots.map((slotVal, i) => {
            const ch = slotVal !== null ? pool[slotVal].ch : '';
            return (
              <TouchableOpacity
                key={i}
                style={[
                  styles.slot,
                  slotVal !== null && styles.slotFilled,
                  status === 'wrong' && styles.slotWrong,
                ]}
                onPress={() => onTapSlot(i)}
                activeOpacity={0.7}
              >
                <Text style={styles.slotText}>{ch}</Text>
              </TouchableOpacity>
            );
          })}
        </Animated.View>
      )}

      <View style={styles.bank}>
        {pool.map((tok) => {
          const used = usedIds.has(tok.id);
          return (
            <TouchableOpacity
              key={tok.id}
              style={[styles.bankBtn, used && styles.bankBtnUsed]}
              onPress={() => onTapLetter(tok.id)}
              disabled={used || status !== 'idle'}
              activeOpacity={0.7}
            >
              <Text style={[styles.bankText, used && styles.bankTextUsed]}>{used ? '' : tok.ch}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ===========================================================================
// PRONOUNCE
// ===========================================================================
function PronouncePhase({ card, onCorrect, onSkip }: {
  card: Vocabulary; onCorrect: (firstTry: boolean) => void; onSkip: () => void;
}) {
  const [recording, setRecording] = useState(false);
  const [recognised, setRecognised] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [voiceErr, setVoiceErr] = useState<string | null>(null);
  const voiceAvailable = useRef(isVoiceAvailable()).current;
  const micScale = useRef(new Animated.Value(1)).current;

  useEffect(() => { speakArabic(card.arabic); }, [card.arabic]);

  const reset = () => { setRecognised(''); setStatus('idle'); setVoiceErr(null); };

  const onMicIn = async () => {
    if (!voiceAvailable) { setVoiceErr(uz.flashcards.micUnavailable); return; }
    if (status === 'correct') return;
    reset();
    setRecording(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    Animated.spring(micScale, { toValue: 1.2, useNativeDriver: true }).start();
    const ok = await startVoiceRecognition('ar-SA', {
      onResult: (text) => {
        setRecognised(text);
        const matched = pronunciationMatches(text, card.arabic);
        if (matched) {
          setStatus('correct');
          playCorrect();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
          setTimeout(() => onCorrect(attempts === 0), 1200);
        } else {
          setStatus('wrong');
          setAttempts((a) => a + 1);
          playWrong();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
        }
      },
      onPartial: (text) => setRecognised(text),
      onError: (err) => {
        setVoiceErr(err === 'unavailable' ? uz.flashcards.micUnavailable :
                    err === 'permission-denied' ? uz.flashcards.micPermissionDenied : err);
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

  const onMicOut = async () => {
    if (!recording) return;
    await stopVoiceRecognition();
    setRecording(false);
    Animated.spring(micScale, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <View style={styles.body}>
      <View style={styles.cardBig}>
        <Text style={styles.emoji}>{typeToEmoji(card.type)}</Text>
        <ArabicText text={card.arabic} size="xl" align="center" />
        <Text style={styles.translit}>{card.transliteration}</Text>
        <TouchableOpacity onPress={() => speakArabic(card.arabic, { slow: true })} style={styles.soundBtn}>
          <Text style={{ fontSize: 26 }}>🔊</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pronStatus}>
        {recording ? <Text style={styles.listening}>{uz.flashcards.listening}</Text> :
         recognised ? (
           <>
             <Text style={styles.smallLabel}>{uz.flashcards.youSaid}</Text>
             <Text style={styles.recognisedText}>{recognised}</Text>
           </>
         ) : null}
        {status === 'correct' && <Text style={styles.pronOk}>✓ {uz.flashcards.correct}</Text>}
        {status === 'wrong' && <Text style={styles.pronWrong}>✕ {uz.flashcards.wrong} — {uz.flashcards.tryAgain}</Text>}
        {voiceErr && <Text style={styles.errSmall}>{voiceErr}</Text>}
      </View>

      <View style={styles.micWrap}>
        <Pressable
          onPressIn={onMicIn}
          onPressOut={onMicOut}
          disabled={!voiceAvailable || status === 'correct'}
          style={({ pressed }) => [
            styles.micBtnWrap,
            (!voiceAvailable || status === 'correct') && { opacity: 0.4 },
          ]}
        >
          <Animated.View style={[
            styles.micBtn,
            recording && styles.micBtnRecording,
            status === 'correct' && styles.micBtnCorrect,
            { transform: [{ scale: micScale }] },
          ]}>
            <Text style={styles.micIcon}>🎙️</Text>
          </Animated.View>
        </Pressable>
        <Text style={styles.holdHint}>{recording ? uz.flashcards.listening : uz.flashcards.holdToSpeak}</Text>
        {!voiceAvailable && (
          <Button title={uz.flashcards.skip + ' →'} variant="outline" onPress={onSkip} style={{ marginTop: spacing.md, alignSelf: 'stretch' }} />
        )}
      </View>
    </View>
  );
}

// ===========================================================================
// DONE
// ===========================================================================
function DonePhase({ total, chooseCorrect, buildCorrect, pronounceCorrect, onRestart, onBack }: {
  total: number; chooseCorrect: number; buildCorrect: number; pronounceCorrect: number;
  onRestart: () => void; onBack: () => void;
}) {
  return (
    <View style={styles.centerBody}>
      <Text style={styles.bigEmoji}>🏆</Text>
      <Text style={styles.excellent}>{uz.flashcards.excellent}</Text>
      <Text style={styles.completedDesc}>{uz.flashcards.completed}</Text>

      <View style={styles.statBox}>
        <Text style={styles.statLabel}>{uz.flashcards.chooseAccuracy}</Text>
        <Text style={styles.statValue}>{chooseCorrect} / {total}</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statLabel}>{uz.flashcards.buildAccuracy}</Text>
        <Text style={styles.statValue}>{buildCorrect} / {total}</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statLabel}>{uz.flashcards.pronounceAccuracy}</Text>
        <Text style={styles.statValue}>{pronounceCorrect} / {total}</Text>
      </View>

      <Button title={uz.flashcards.restart} onPress={onRestart} style={{ marginTop: spacing.lg, alignSelf: 'stretch' }} />
      <Button title={uz.flashcards.backToLessons} variant="outline" onPress={onBack} style={{ marginTop: spacing.md, alignSelf: 'stretch' }} />
    </View>
  );
}

// ===========================================================================
// STYLES
// ===========================================================================
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg },
  closeBtn: { fontSize: 22, color: colors.textSecondary, width: 30 },
  phaseLabel: { fontSize: 13, color: colors.primary, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  counter: { fontSize: 13, color: colors.textSecondary, fontWeight: '600', minWidth: 50, textAlign: 'right' },
  progressWrap: { paddingHorizontal: spacing.lg },

  body: { flex: 1, padding: spacing.lg },
  centerBody: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },

  cardBig: {
    backgroundColor: colors.arabicBg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
    minHeight: 240,
  },
  emoji: { fontSize: 48, marginBottom: spacing.sm },
  bigEmoji: { fontSize: 90 },
  translit: { fontSize: 16, color: colors.textSecondary, fontStyle: 'italic', marginTop: spacing.sm },
  translation: { fontSize: 22, fontWeight: '700', color: colors.text, textAlign: 'center', marginTop: spacing.md },
  translationBig: { fontSize: 28, fontWeight: '700', color: colors.text, textAlign: 'center', marginTop: spacing.sm },
  extraInfo: { fontSize: 14, color: colors.textMuted, marginTop: spacing.md, textAlign: 'center' },
  soundBtn: { position: 'absolute', top: spacing.md, right: spacing.md, padding: spacing.sm },

  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xl },
  navBtn: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  navBtnDisabled: { backgroundColor: colors.border },
  navIcon: { fontSize: 28, color: '#fff', fontWeight: '700' },
  navHint: { flex: 1, textAlign: 'center', color: colors.textSecondary, fontSize: 13, fontWeight: '600' },

  // GoodJob / Done
  goodJob: { fontSize: 30, fontWeight: '700', color: colors.text, marginTop: spacing.md },
  goodJobDesc: { fontSize: 16, color: colors.textSecondary, marginTop: spacing.sm },
  ready: { fontSize: 14, color: colors.textMuted, marginTop: spacing.lg, textAlign: 'center' },
  excellent: { fontSize: 32, fontWeight: '700', color: colors.primary, marginTop: spacing.md },
  completedDesc: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.sm },
  statBox: {
    backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg,
    marginTop: spacing.md, alignItems: 'center', alignSelf: 'stretch',
    borderWidth: 1, borderColor: colors.border,
  },
  statLabel: { fontSize: 12, color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '700' },
  statValue: { fontSize: 26, fontWeight: '700', color: colors.text, marginTop: spacing.xs },

  // CHOOSE
  optionsCol: { marginTop: spacing.lg, gap: spacing.md },
  optionBtn: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
  },
  optionCorrect: { backgroundColor: colors.success, borderColor: colors.success },
  optionWrong: { backgroundColor: colors.error, borderColor: colors.error },
  optionText: { fontSize: 16, fontWeight: '600', color: colors.text, textAlign: 'center' },

  // BUILD
  buildHint: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.lg },
  slotsRow: {
    flexDirection: 'row-reverse', // RTL: first slot on the right
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  slot: {
    width: 46, height: 56, borderRadius: radius.md,
    backgroundColor: colors.card, borderWidth: 2, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  slotFilled: { borderColor: colors.primary, backgroundColor: colors.arabicBg },
  slotWrong: { borderColor: colors.error, backgroundColor: '#ffebee' },
  slotText: { fontSize: 26, color: colors.text },
  fullWordBox: {
    backgroundColor: colors.arabicBg, borderRadius: radius.lg,
    padding: spacing.lg, marginTop: spacing.md, alignItems: 'center',
    borderWidth: 2, borderColor: colors.success,
  },
  correctBadge: { marginTop: spacing.sm, color: colors.success, fontSize: 16, fontWeight: '700' },
  bank: {
    flexDirection: 'row-reverse', justifyContent: 'center', flexWrap: 'wrap',
    marginTop: spacing.xl, gap: spacing.sm,
  },
  bankBtn: {
    width: 52, height: 60, borderRadius: radius.md,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.primary, shadowOpacity: 0.25, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  bankBtnUsed: { backgroundColor: 'transparent', shadowOpacity: 0, elevation: 0, borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed' },
  bankText: { fontSize: 28, color: '#fff', fontWeight: '600' },
  bankTextUsed: { color: 'transparent' },

  // PRONOUNCE
  pronStatus: { alignItems: 'center', marginTop: spacing.lg, minHeight: 60 },
  smallLabel: { fontSize: 11, color: colors.primary, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '700' },
  listening: { fontSize: 14, color: colors.primary, fontWeight: '700' },
  recognisedText: { fontSize: 22, color: colors.text, marginTop: spacing.xs, textAlign: 'center' },
  pronOk: { fontSize: 18, fontWeight: '700', color: colors.success, marginTop: spacing.sm },
  pronWrong: { fontSize: 14, fontWeight: '700', color: colors.error, marginTop: spacing.sm, textAlign: 'center' },
  errSmall: { fontSize: 12, color: colors.error, marginTop: spacing.sm, textAlign: 'center' },
  micWrap: { alignItems: 'center', marginTop: spacing.lg },
  micBtnWrap: { alignItems: 'center', justifyContent: 'center' },
  micBtn: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.primary, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6,
  },
  micBtnRecording: { backgroundColor: colors.error },
  micBtnCorrect: { backgroundColor: colors.success },
  micIcon: { fontSize: 44 },
  holdHint: { marginTop: spacing.md, fontSize: 13, color: colors.textSecondary, fontWeight: '600' },

  errorText: { textAlign: 'center', padding: spacing.lg, color: colors.textSecondary },
});
