// All sound is made locally, after a user gesture.
const Sound = (() => {
  let context, volume, noise;

  function enable(on) {
    if (!window.AudioContext) return;
    if (!context && on) {
      context = new AudioContext();
      volume = context.createGain();
      volume.connect(context.destination);
      noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    if (!context) return;
    if (on && context.state === 'suspended') context.resume().catch(() => {});
    volume.gain.value = on ? 0.6 : 0;
  }

  function note(hz, duration, amplitude, delay = 0) {
    if (!context || !volume.gain.value) return;
    const source = hz ? context.createOscillator() : context.createBufferSource();
    if (hz) source.frequency.value = hz;
    else source.buffer = noise;
    const gain = context.createGain();
    const t = context.currentTime + delay;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(amplitude, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    source.connect(gain).connect(volume);
    source.start(t);
    source.stop(t + duration);
  }

  function cue(action) {
    if (action === 'signal') {
      for (const offset of [0, 1.6]) {
        note(0, 0.85, 0.07, offset);
        [0.1, 0.35, 0.6].forEach(t => note(660, 0.3, 0.25, t + offset));
        note(440, 0.85, 0.3, 0.85 + offset);
      }
    } else if (action === 'descend') {
      note(74, 2.3, 0.18);
      note(0, 1.8, 0.05);
      note(51, 1.1, 0.24, 0.55);
      note(0, 0.48, 0.14, 0.55);
    } else if (action === 'wake') {
      note(0, 1.8, 0.04);
      note(920, 2.2, 0.025);
    } else if (action === 'fire') {
      note(0, 0.8, 0.08);
      note(90, 1, 0.3);
      note(880, 0.42, 0.08, 0.86);
    } else if (action === 'install' || action === 'collect') {
      [220, 330, 440, 554].forEach((hz, i) => note(hz, 1.5, 0.13, i * 0.15));
    } else {
      note(0, 0.055, 0.06);
      note(540, 0.1, 0.05);
    }
  }

  function tune(distance) {
    note(0, 0.12, Math.min(0.045, distance * 0.006));
    if (distance < 8) note(660, 0.27, 0.15 / (1 + distance));
  }

  return { enable, cue, tune };
})();
