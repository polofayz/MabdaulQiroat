import * as Speech from 'expo-speech';
import { useProgressStore } from '../store/progressStore';

let bestArabicVoiceId: string | null | undefined;

const PREFERRED_VOICE_HINTS = ['ar-sa', 'ar-eg', 'ar-ae', 'ar'];

async function pickBestArabicVoice(): Promise<string | null> {
  if (bestArabicVoiceId !== undefined) return bestArabicVoiceId;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const arabic = voices.filter((v) => (v.language || '').toLowerCase().startsWith('ar'));
    if (arabic.length === 0) {
      bestArabicVoiceId = null;
      return null;
    }
    const enhanced = arabic.filter((v: any) => v.quality === 'Enhanced' || v.quality === Speech.VoiceQuality?.Enhanced);
    const pool = enhanced.length > 0 ? enhanced : arabic;
    let chosen = pool[0];
    for (const hint of PREFERRED_VOICE_HINTS) {
      const found = pool.find((v) => (v.language || '').toLowerCase() === hint);
      if (found) {
        chosen = found;
        break;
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
      rate: opts.slow ? 0.5 : Math.max(0.85, settings.speechRate),
      pitch: 1.0,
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
