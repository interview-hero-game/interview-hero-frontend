let audioContext;

const getContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

const playTone = (frequency, duration, type = "sine", gainValue = 0.06) => {
  const ctx = getContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = gainValue;

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
};

export const playStartSound = () => {
  playTone(440, 0.12, "triangle", 0.08);
  setTimeout(() => playTone(660, 0.15, "triangle", 0.08), 120);
};

export const playStarSound = () => {
  playTone(740, 0.08, "sine", 0.07);
  setTimeout(() => playTone(880, 0.1, "sine", 0.07), 90);
};

export const playBossSound = () => {
  playTone(180, 0.3, "sawtooth", 0.09);
  setTimeout(() => playTone(220, 0.3, "sawtooth", 0.09), 160);
};
