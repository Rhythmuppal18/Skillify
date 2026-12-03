/**
 * Zero-asset Web Audio API Synthesizer for Quiz UI feedback cues
 */

let audioCtx = null;

export function playSkillifyTone(type = 'click', enabled = true) {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const playNote = (freq, startOffset, dur, wave = 'sine', gainPeak = 0.06) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.02);
    };

    if (type === 'correct') {
      playNote(523.25, 0, 0.11, 'triangle', 0.07);
      playNote(659.25, 0.08, 0.16, 'triangle', 0.07);
    } else if (type === 'wrong') {
      playNote(220, 0, 0.14, 'sawtooth', 0.045);
      playNote(175, 0.09, 0.16, 'sawtooth', 0.04);
    } else if (type === 'cert' || type === 'win') {
      playNote(523.25, 0, 0.12, 'triangle', 0.07);
      playNote(659.25, 0.1, 0.12, 'triangle', 0.07);
      playNote(783.99, 0.2, 0.24, 'triangle', 0.08);
    } else {
      playNote(440, 0, 0.055, 'sine', 0.04);
    }
  } catch (_) {
    // Graceful fallback if AudioContext is restricted
  }
}
