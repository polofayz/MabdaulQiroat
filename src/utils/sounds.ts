import { Audio } from 'expo-av';
import { useProgressStore } from '../store/progressStore';

let correctSound: Audio.Sound | null = null;
let wrongSound: Audio.Sound | null = null;
let loading = false;

async function ensureLoaded() {
  if (correctSound && wrongSound) return;
  if (loading) return;
  loading = true;
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    });
    const [c, w] = await Promise.all([
      Audio.Sound.createAsync(require('../../assets/sounds/correct.wav'), { volume: 1.0 }),
      Audio.Sound.createAsync(require('../../assets/sounds/wrong.wav'), { volume: 1.0 }),
    ]);
    correctSound = c.sound;
    wrongSound = w.sound;
  } catch (e) {
    console.warn('Sound load error:', e);
  } finally {
    loading = false;
  }
}

async function play(sound: Audio.Sound | null) {
  if (!sound) return;
  try {
    await sound.setPositionAsync(0);
    await sound.playAsync();
  } catch (e) {
    console.warn('Sound play error:', e);
  }
}

export async function playCorrect() {
  if (!useProgressStore.getState().settings.soundEnabled) return;
  await ensureLoaded();
  await play(correctSound);
}

export async function playWrong() {
  if (!useProgressStore.getState().settings.soundEnabled) return;
  await ensureLoaded();
  await play(wrongSound);
}

export async function unloadSounds() {
  try {
    await correctSound?.unloadAsync();
    await wrongSound?.unloadAsync();
  } catch {}
  correctSound = null;
  wrongSound = null;
}
