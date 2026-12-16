// Tiny beeps with WebAudio. No files, no network.
let ctx = null;
export let soundOn = true;
export function toggleSound() { soundOn = !soundOn; return soundOn; }
function tone(freq, dur, type, gain) {
  if (!soundOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch (e) { /* audio is optional */ }
}
export const sfx = {
  found() { tone(880, 0.14); setTimeout(() => tone(1318, 0.18), 90); },
  wrong() { tone(180, 0.22, "square", 0.06); },
  hint() { tone(660, 0.16, "triangle"); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.22), i * 120)); },
  over() { [392, 330, 262].forEach((f, i) => setTimeout(() => tone(f, 0.26), i * 160)); },
};
