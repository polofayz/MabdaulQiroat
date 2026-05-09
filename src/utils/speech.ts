import * as Speech from 'expo-speech';
import { useProgressStore } from '../store/progressStore';

// Арабча матнни ўқиш учун. iOS ва Android да арабча овоз бор.
export function speakArabic(text: string, opts: { slow?: boolean } = {}) {
  const settings = useProgressStore.getState().settings;
  if (!settings.soundEnabled) return;

  Speech.stop();
  Speech.speak(text, {
    language: 'ar',                              // Arabic
    rate: opts.slow ? 0.45 : settings.speechRate,
    pitch: 1.0,
    onError: (e) => console.warn('TTS error:', e),
  });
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
