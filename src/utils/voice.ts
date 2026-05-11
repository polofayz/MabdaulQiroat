// Optional speech-to-text. Requires a dev build — Expo Go won't load the native module.
// We import lazily and guard every call so the screen still works (mic stage shows a hint).

type VoiceModule = typeof import('@react-native-voice/voice').default;

let Voice: VoiceModule | null = null;
let loadAttempted = false;

function load(): VoiceModule | null {
  if (loadAttempted) return Voice;
  loadAttempted = true;
  try {
    Voice = require('@react-native-voice/voice').default;
  } catch (e) {
    console.warn('Voice native module unavailable:', e);
    Voice = null;
  }
  return Voice;
}

export function isVoiceAvailable(): boolean {
  return !!load();
}

export type VoiceHandlers = {
  onResult: (text: string) => void;
  onPartial?: (text: string) => void;
  onError: (err: string) => void;
  onEnd?: () => void;
};

export async function startVoiceRecognition(locale: string, handlers: VoiceHandlers) {
  const v = load();
  if (!v) {
    handlers.onError('unavailable');
    return false;
  }
  v.onSpeechResults = (e: any) => {
    const arr: string[] = e?.value || [];
    if (arr.length > 0) handlers.onResult(arr[0]);
  };
  v.onSpeechPartialResults = (e: any) => {
    const arr: string[] = e?.value || [];
    if (arr.length > 0 && handlers.onPartial) handlers.onPartial(arr[0]);
  };
  v.onSpeechError = (e: any) => {
    handlers.onError(e?.error?.message || e?.error?.code || 'error');
  };
  v.onSpeechEnd = () => {
    handlers.onEnd?.();
  };
  try {
    await v.start(locale);
    return true;
  } catch (e: any) {
    handlers.onError(e?.message || 'start failed');
    return false;
  }
}

export async function stopVoiceRecognition() {
  const v = load();
  if (!v) return;
  try {
    await v.stop();
  } catch {}
  try {
    v.removeAllListeners();
  } catch {}
}

export async function cancelVoiceRecognition() {
  const v = load();
  if (!v) return;
  try {
    await v.cancel();
  } catch {}
}

// Normalise Arabic text for comparison: strip diacritics, tatweel, punctuation,
// normalise alef/ya/ta-marbuta variants, lowercase, collapse whitespace.
const ARABIC_DIACRITICS = /[ً-ْٰـ]/g;
const PUNCT = /[،؛؟٪-٭.,!?؛،"'`~()[\]{}<>:;\\/|_\-]/g;

export function normaliseArabic(text: string): string {
  return (text || '')
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, '')
    .replace(PUNCT, ' ')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array(b.length + 1).fill(0).map((_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[b.length];
}

export function pronunciationMatches(spoken: string, target: string): boolean {
  const a = normaliseArabic(spoken);
  const b = normaliseArabic(target);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.includes(b) || b.includes(a)) return true;
  const dist = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length);
  return dist / maxLen <= 0.25;
}
