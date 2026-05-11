// Speech-to-text via expo-speech-recognition (Expo SDK 54+, New Architecture friendly).
// Requires a dev-build for native module access; falls back gracefully in Expo Go.

type SpeechModule = typeof import('expo-speech-recognition').ExpoSpeechRecognitionModule;

let mod: SpeechModule | null = null;
let loadAttempted = false;

function load(): SpeechModule | null {
  if (loadAttempted) return mod;
  loadAttempted = true;
  try {
    mod = require('expo-speech-recognition').ExpoSpeechRecognitionModule;
  } catch (e) {
    console.warn('Speech recognition native module unavailable:', e);
    mod = null;
  }
  return mod;
}

export function isVoiceAvailable(): boolean {
  const m = load();
  if (!m) return false;
  try {
    return m.isRecognitionAvailable();
  } catch {
    return false;
  }
}

export type VoiceHandlers = {
  onResult: (text: string) => void;
  onPartial?: (text: string) => void;
  onError: (err: string) => void;
  onEnd?: () => void;
};

type Subscription = { remove: () => void };
let activeSubs: Subscription[] = [];

function clearListeners() {
  activeSubs.forEach((s) => { try { s.remove(); } catch {} });
  activeSubs = [];
}

export async function startVoiceRecognition(locale: string, handlers: VoiceHandlers): Promise<boolean> {
  const m = load();
  if (!m) {
    handlers.onError('unavailable');
    return false;
  }
  try {
    const perm = await m.requestPermissionsAsync();
    if (!perm.granted) {
      handlers.onError('permission-denied');
      return false;
    }
  } catch (e: any) {
    handlers.onError(e?.message || 'permission failed');
    return false;
  }

  clearListeners();

  activeSubs.push(
    (m as any).addListener('result', (e: any) => {
      const text: string = e?.results?.[0]?.transcript || '';
      if (!text) return;
      if (e?.isFinal) {
        handlers.onResult(text);
      } else if (handlers.onPartial) {
        handlers.onPartial(text);
      }
    })
  );
  activeSubs.push(
    (m as any).addListener('error', (e: any) => {
      handlers.onError(e?.error || e?.message || 'error');
    })
  );
  activeSubs.push(
    (m as any).addListener('end', () => {
      handlers.onEnd?.();
      clearListeners();
    })
  );

  try {
    m.start({
      lang: locale,
      interimResults: true,
      continuous: false,
      maxAlternatives: 1,
      requiresOnDeviceRecognition: false,
    });
    return true;
  } catch (e: any) {
    handlers.onError(e?.message || 'start failed');
    clearListeners();
    return false;
  }
}

export async function stopVoiceRecognition() {
  const m = load();
  if (!m) return;
  try { m.stop(); } catch {}
}

export async function cancelVoiceRecognition() {
  const m = load();
  if (!m) return;
  try { m.abort(); } catch {}
  clearListeners();
}

// ---- Arabic normalisation + fuzzy match ----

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
