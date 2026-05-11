import * as Speech from 'expo-speech';
import { useProgressStore } from '../store/progressStore';

let bestArabicVoiceId: string | null | undefined;

// Preference order: classical Saudi voices (Maged is the canonical iOS Fusha voice),
// then any ar-SA, then ar-EG / ar-AE, then plain ar.
const NAME_HINTS = ['maged', 'tarik', 'laila'];
const LANG_HINTS = ['ar-sa', 'ar-eg', 'ar-ae', 'ar'];
const QUALITY_ORDER = ['Premium', 'Enhanced', 'Default'];

async function pickBestArabicVoice(): Promise<string | null> {
  if (bestArabicVoiceId !== undefined) return bestArabicVoiceId;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const arabic = voices.filter((v) => (v.language || '').toLowerCase().startsWith('ar'));
    if (arabic.length === 0) {
      bestArabicVoiceId = null;
      return null;
    }

    // Group by quality, pick the best non-empty bucket.
    let pool: typeof arabic = [];
    for (const q of QUALITY_ORDER) {
      const bucket = arabic.filter((v: any) => v.quality === q);
      if (bucket.length > 0) { pool = bucket; break; }
    }
    if (pool.length === 0) pool = arabic;

    // Within the bucket, prefer voices by name/identifier hint, then by language.
    const lower = (s?: string) => (s || '').toLowerCase();
    let chosen = pool[0];

    for (const hint of NAME_HINTS) {
      const found = pool.find((v: any) =>
        lower(v.name).includes(hint) || lower(v.identifier).includes(hint));
      if (found) { chosen = found; break; }
    }
    if (chosen === pool[0]) {
      for (const lh of LANG_HINTS) {
        const found = pool.find((v) => lower(v.language) === lh);
        if (found) { chosen = found; break; }
      }
    }

    bestArabicVoiceId = chosen.identifier || null;
    return bestArabicVoiceId;
  } catch {
    bestArabicVoiceId = null;
    return null;
  }
}

export function speakArabic(text: string, opts: { slow?: boolean } = {}) {
  const settings = useProgressStore.getState().settings;
  if (!settings.soundEnabled) return;

  Speech.stop();

  const speak = (voiceId?: string | null) => {
    Speech.speak(text, {
      language: 'ar-SA',
      voice: voiceId || undefined,
      // Slightly slower for classical recitation feel.
      rate: opts.slow ? 0.45 : Math.min(settings.speechRate, 0.7),
      pitch: 0.95,
      onError: (e) => console.warn('TTS error:', e),
    });
  };

  if (bestArabicVoiceId === undefined) {
    pickBestArabicVoice().then(speak).catch(() => speak(null));
  } else {
    speak(bestArabicVoiceId);
  }
}

export function stopSpeech() {
  Speech.stop();
}

export function speakUzbek(text: string) {
  const settings = useProgressStore.getState().settings;
  if (!settings.soundEnabled) return;

  Speech.stop();
  Speech.speak(text, {
    language: 'uz',
    rate: settings.speechRate,
  });
}
