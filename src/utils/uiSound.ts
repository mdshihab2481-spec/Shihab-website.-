/**
 * Pure Native Web Audio API UI Synthesizer Utility
 * - Zero external audio assets (.mp3/.wav) or libraries
 * - Starts muted (false) by default on first visit
 * - Lazily initializes/resumes AudioContext only upon user interaction
 */

const SOUND_STORAGE_KEY = 'shihab_ui_sound_enabled';

let audioCtx: AudioContext | null = null;
const listeners = new Set<(enabled: boolean) => void>();

export function isSoundEnabled(): boolean {
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage restriction errors
  }
  listeners.forEach((listener) => listener(enabled));
}

export function subscribeSoundPreference(
  listener: (enabled: boolean) => void
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }

  return audioCtx;
}

/**
 * Soft tactile cyber-click (~800Hz-1100Hz short sine/triangle blip, ~35ms decay)
 */
export function playClickSound(force = false): void {
  if (!force && !isSoundEnabled()) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1060, now);
    osc.frequency.exponentialRampToValueAtTime(810, now + 0.035);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.028, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);
  } catch {
    // Fail silently if audio playback is blocked
  }
}

/**
 * Subtle smooth transition sweep when switching portfolio views/routes
 */
export function playTransitionSound(): void {
  if (!isSoundEnabled()) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(540, now);
    subOsc.frequency.exponentialRampToValueAtTime(880, now + 0.14);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.02, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 0.18);
    subOsc.stop(now + 0.18);
  } catch {
    // Fail silently if audio playback is blocked
  }
}

export function toggleSoundPreference(): boolean {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  if (next) {
    playClickSound(true);
  }
  return next;
}
