// Synthetic sound engine — Web Audio API, no audio files needed
let _ctx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (_ctx.state === "suspended") _ctx.resume();
  return _ctx;
}

// Call this on the first user gesture to unlock AudioContext
export function initAudio() {
  getCtx();
}

function tone({ freq = 440, type = "sine", vol = 0.1, attack = 0, decay = 0.12, freqEnd = null }) {
  try {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + attack);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, c.currentTime + attack + decay);
    gain.gain.setValueAtTime(vol, c.currentTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + attack + decay);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + attack);
    osc.stop(c.currentTime + attack + decay + 0.02);
  } catch (_) {}
}

export function playClick() {
  tone({ freq: 500, freqEnd: 250, vol: 0.07, decay: 0.10 });
}

export function playHover() {
  tone({ freq: 1600, vol: 0.018, decay: 0.04 });
}

export function playTrackSelect() {
  tone({ freq: 440, vol: 0.07, decay: 0.13 });
  tone({ freq: 660, vol: 0.05, decay: 0.13, attack: 0.07 });
}

export function playNavClick() {
  tone({ freq: 700, freqEnd: 900, vol: 0.05, decay: 0.07 });
}

export function playTick(progress = 0.5) {
  // progress 0–1: pitch and brightness rise as counter climbs
  const freq = 280 + progress * 720;
  const vol  = 0.022 + progress * 0.018;
  const decay = 0.05 - progress * 0.02;
  tone({ freq, vol, decay });
}

export function playComplete() {
  // Three-note ascending chord hit at 100%
  [[330, 0], [495, 0.07], [660, 0.13], [990, 0.2]].forEach(([freq, attack]) => {
    tone({ freq, vol: 0.06, decay: 0.55, attack });
  });
}

export function playWipe() {
  // Ascending shimmer as screen slides away
  [0, 0.06, 0.12].forEach((attack, i) => {
    tone({ freq: 350 * (i + 1), vol: 0.045, decay: 0.35, attack });
  });
}
