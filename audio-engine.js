// Web Audio 互動音效引擎 + 廣東話語音朗讀 (zh-HK)

let audioCtx = null;
let sfxEnabled = true;

const FREQS = {
  Do: 261.63,
  Re: 293.66,
  Mi: 329.63,
  Fa: 349.23,
  Sol: 392.0,
  La: 440.0,
  Ti: 493.88,
  Do2: 523.25
};

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = enabled;
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.25, type = 'triangle', volume = 0.24) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (type === 'correct') {
    playTone(FREQS.Do2, 0.16);
    setTimeout(() => playTone(FREQS.Mi, 0.16), 70);
    setTimeout(() => playTone(FREQS.Sol, 0.26), 140);
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(215, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    [FREQS.Do, FREQS.Mi, FREQS.Sol, FREQS.Do2].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.32), i * 115);
    });
  } else if (type === 'pop' || type === 'splash') {
    playTone(FREQS.Sol, 0.12, 'sine', 0.2);
    setTimeout(() => playTone(FREQS.Do2, 0.18, 'sine', 0.2), 75);
  } else if (type === 'check') {
    playTone(FREQS.Mi, 0.12, 'triangle', 0.2);
    setTimeout(() => playTone(FREQS.La, 0.2, 'triangle', 0.22), 80);
  }
}

export function speakCantonese(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = String(text).replace(/[🌏🗺️🏙️🏅📕⭐🔥🔊🔇🤝♻️🥗🏮🚇🚒📚🏥🌳📮✨🎉💡🏆✅⚠️🚫🟦🟨🟫📍📖🐉⛰️🧧❤️💧🔄🌾🥦🍖🧼💡🌟]/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}
