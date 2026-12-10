let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySec = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // Ignore audio errors when autoplay is restricted
  }
}

export const parkSounds = {
  pickup(enabled: boolean, combo = 1) {
    if (!enabled) return;
    const base = 440 + Math.min(combo, 6) * 45;
    playTone(base, 0.12, 'sine', 0.07, 0);
    playTone(base * 1.25, 0.14, 'triangle', 0.05, 0.05);
  },
  hit(enabled: boolean) {
    if (!enabled) return;
    playTone(170, 0.16, 'sawtooth', 0.05, 0);
    playTone(125, 0.22, 'triangle', 0.06, 0.06);
  },
  flip(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.07, 'sine', 0.04, 0);
  },
  match(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'sine', 0.06, 0);
    playTone(659.25, 0.16, 'sine', 0.06, 0.07);
  },
  celebrate(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, 0.22, 'triangle', 0.06, idx * 0.08));
  },
};
