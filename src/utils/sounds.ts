import { createAudioPlayer, setAudioModeAsync, AudioPlayer } from 'expo-audio';
import { useProgressStore } from '../store/progressStore';

let correctPlayer: AudioPlayer | null = null;
let wrongPlayer: AudioPlayer | null = null;
let modeConfigured = false;

function ensureLoaded() {
  if (!modeConfigured) {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldRouteThroughEarpiece: false,
    }).catch(() => {});
    modeConfigured = true;
  }
  if (!correctPlayer) {
    try {
      correctPlayer = createAudioPlayer(require('../../assets/sounds/correct.wav'));
      correctPlayer.volume = 1.0;
    } catch (e) {
      console.warn('Failed to load correct sound:', e);
    }
  }
  if (!wrongPlayer) {
    try {
      wrongPlayer = createAudioPlayer(require('../../assets/sounds/wrong.wav'));
      wrongPlayer.volume = 1.0;
    } catch (e) {
      console.warn('Failed to load wrong sound:', e);
    }
  }
}

async function play(player: AudioPlayer | null) {
  if (!player) return;
  try {
    await player.seekTo(0);
    player.play();
  } catch (e) {
    console.warn('Sound play error:', e);
  }
}

export async function playCorrect() {
  if (!useProgressStore.getState().settings.soundEnabled) return;
  ensureLoaded();
  await play(correctPlayer);
}

export async function playWrong() {
  if (!useProgressStore.getState().settings.soundEnabled) return;
  ensureLoaded();
  await play(wrongPlayer);
}

export function unloadSounds() {
  try { correctPlayer?.release(); } catch {}
  try { wrongPlayer?.release(); } catch {}
  correctPlayer = null;
  wrongPlayer = null;
}
