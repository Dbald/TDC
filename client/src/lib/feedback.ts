/**
 * Sound and haptic feedback for the whole site.
 *
 * Every sound is synthesized with the Web Audio API: no audio files to load,
 * nothing to license, and each one is a few milliseconds of CPU. The palette
 * is "paper and print": soft taps, page shuffles, a whoosh for the push into
 * Devin's world, and a small game-like chime when a character loads in.
 *
 * Phones that support it also get a short vibration with each sound.
 * One switch (the speaker in the header) turns both off; the choice is saved.
 *
 * Browsers only allow audio after the visitor has interacted with the page, so
 * the audio context is created on the first click or key press. Until then,
 * sounds are skipped silently.
 */

export type Sfx =
  | "tap" // buttons and links
  | "hover" // pointer enters something clickable (mouse only, no vibration)
  | "select" // a choice: a tab, a filter
  | "open" // a menu or panel opens; sound switched on
  | "close" // and closes
  | "page" // moving to another page
  | "whoosh" // Meet Devin: the frame starts pushing the page away
  | "thud" // each edge of the push landing
  | "swap" // switching Devins
  | "spawn" // a Devin loading in
  | "play" // starting a video
  | "success"
  | "error";

/* ------------------------------------------------------------------ setting */

const KEY = "tdc-sound";
const listeners = new Set<() => void>();

function readSetting() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

let enabled = typeof window === "undefined" ? false : readSetting();

export const soundSetting = {
  get: () => enabled,
  set(value: boolean) {
    enabled = value;
    try {
      localStorage.setItem(KEY, value ? "on" : "off");
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

/* -------------------------------------------------------------------- audio */

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let noise: AudioBuffer | null = null;

/** The audio context, created on demand, but only inside a user gesture. */
function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const activation = (navigator as Navigator & { userActivation?: { isActive: boolean } })
      .userActivation;
    if (activation && !activation.isActive) return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = 0.55;
    // Keeps overlapping sounds polite
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 6;
    out.connect(comp);
    comp.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

type ToneOpts = {
  type?: OscillatorType;
  f0: number;
  f1?: number;
  at?: number;
  dur: number;
  gain: number;
  attack?: number;
};

function tone(c: AudioContext, { type = "triangle", f0, f1, at = 0, dur, gain, attack = 0.004 }: ToneOpts) {
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(out!);
  o.start(t);
  o.stop(t + dur + 0.05);
}

type HissOpts = {
  filter?: BiquadFilterType;
  f0: number;
  f1?: number;
  q?: number;
  at?: number;
  dur: number;
  gain: number;
  /** "hit": instant attack, then decay. "swell": rises to the middle, falls away. */
  shape?: "hit" | "swell";
};

function hiss(c: AudioContext, { filter = "bandpass", f0, f1, q = 1, at = 0, dur, gain, shape = "hit" }: HissOpts) {
  const t = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  if (shape === "swell") {
    g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.45);
  } else {
    g.gain.exponentialRampToValueAtTime(gain, t + 0.003);
  }
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(out!);
  // Start at a random point so repeated sounds never sound identical
  src.start(t, Math.random() * 0.8);
  src.stop(t + dur + 0.05);
}

const SOUNDS: Record<Sfx, (c: AudioContext) => void> = {
  tap: (c) => {
    tone(c, { f0: 520, f1: 330, dur: 0.07, gain: 0.16 });
    hiss(c, { filter: "highpass", f0: 3200, dur: 0.025, gain: 0.05 });
  },
  hover: (c) => {
    hiss(c, { f0: 5200, q: 4, dur: 0.02, gain: 0.03 });
  },
  select: (c) => {
    tone(c, { f0: 740, dur: 0.05, gain: 0.12 });
    tone(c, { f0: 1110, at: 0.045, dur: 0.08, gain: 0.1 });
  },
  open: (c) => {
    tone(c, { f0: 420, f1: 680, dur: 0.11, gain: 0.13 });
    hiss(c, { f0: 1400, f1: 3000, q: 0.8, dur: 0.12, gain: 0.05, shape: "swell" });
  },
  close: (c) => {
    tone(c, { f0: 680, f1: 400, dur: 0.11, gain: 0.12 });
    hiss(c, { f0: 3000, f1: 1200, q: 0.8, dur: 0.1, gain: 0.04, shape: "swell" });
  },
  page: (c) => {
    // Two quick paper rustles
    hiss(c, { f0: 1500, f1: 2600, q: 0.7, dur: 0.15, gain: 0.12, shape: "swell" });
    hiss(c, { f0: 2600, f1: 1800, q: 0.9, at: 0.08, dur: 0.12, gain: 0.07, shape: "swell" });
  },
  whoosh: (c) => {
    hiss(c, { f0: 260, f1: 2400, q: 0.7, dur: 1.5, gain: 0.2, shape: "swell" });
    tone(c, { type: "sine", f0: 95, f1: 52, dur: 1.3, gain: 0.12, attack: 0.25 });
  },
  thud: (c) => {
    tone(c, { type: "sine", f0: 150, f1: 58, dur: 0.22, gain: 0.32 });
    hiss(c, { filter: "lowpass", f0: 900, dur: 0.09, gain: 0.12 });
  },
  swap: (c) => {
    hiss(c, { f0: 900, f1: 3400, q: 1.1, dur: 0.22, gain: 0.14, shape: "swell" });
    tone(c, { f0: 330, f1: 495, at: 0.1, dur: 0.09, gain: 0.09 });
  },
  spawn: (c) => {
    // A scan rising, then a little "loaded" arpeggio
    tone(c, { type: "sawtooth", f0: 110, f1: 660, dur: 0.6, gain: 0.035, attack: 0.05 });
    hiss(c, { filter: "highpass", f0: 5000, f1: 9000, dur: 0.6, gain: 0.03, shape: "swell" });
    [660, 880, 1320].forEach((f, i) => tone(c, { f0: f, at: 0.55 + i * 0.07, dur: 0.12, gain: 0.09 }));
  },
  play: (c) => {
    tone(c, { f0: 392, dur: 0.06, gain: 0.1 });
    tone(c, { f0: 587, at: 0.06, dur: 0.12, gain: 0.1 });
  },
  success: (c) => {
    [523, 659, 784, 1047].forEach((f, i) => tone(c, { f0: f, at: i * 0.08, dur: 0.16, gain: 0.11 }));
  },
  error: (c) => {
    tone(c, { f0: 300, dur: 0.14, gain: 0.13 });
    tone(c, { f0: 210, at: 0.13, dur: 0.2, gain: 0.13 });
  },
};

/* ------------------------------------------------------------------ haptics */

const HAPTICS: Partial<Record<Sfx, number | number[]>> = {
  tap: 8,
  select: 12,
  open: 10,
  close: 10,
  page: 6,
  whoosh: 18,
  thud: 22,
  swap: [10, 30, 12],
  spawn: [12, 50, 12, 30, 24],
  play: 12,
  success: [10, 40, 10, 40, 24],
  error: [40, 60, 40],
};

function buzz(name: Sfx) {
  const pattern = HAPTICS[name];
  if (!pattern || typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  // Browsers refuse (and log) vibration before the visitor has touched the page
  const activation = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (activation && !activation.hasBeenActive) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* not allowed here */
  }
}

/* ------------------------------------------------------------------- public */

let lastHover = 0;

/** Play a sound (and its vibration, on phones), if feedback is switched on. */
export function feedback(name: Sfx) {
  if (!enabled || typeof document === "undefined" || document.hidden) return;
  if (name === "hover") {
    const now = performance.now();
    if (now - lastHover < 45) return;
    lastHover = now;
  }
  buzz(name);
  const c = audio();
  if (!c) return;
  try {
    SOUNDS[name](c);
  } catch {
    /* audio is a nicety; never let it break the page */
  }
}

/** Play a sound after a delay (e.g. in step with an animation). */
export function feedbackAt(name: Sfx, seconds: number) {
  const id = window.setTimeout(() => feedback(name), seconds * 1000);
  return () => window.clearTimeout(id);
}

/** Make sure the audio context exists; call from a user gesture. */
export function primeAudio() {
  if (enabled) audio();
}

/**
 * Set before a navigation that brings its own sound (Meet Devin), so the
 * generic page-turn sound skips it.
 */
export const routeSound = { quietNext: false };
