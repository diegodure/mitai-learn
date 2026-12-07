let context: AudioContext | null = null;
let enabled = true;

const getContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') {
    void context.resume();
  }
  return context;
};

const tone = (
  frequency: number,
  start: number,
  duration: number,
  gainValue = 0.12,
  type: OscillatorType = 'sine'
) => {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;

  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const startAt = audio.currentTime + start;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainValue, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.05);
};

const playCorrect = () => {
  tone(660, 0, 0.12);
  tone(880, 0.1, 0.16);
};

const playWrong = () => {
  tone(320, 0, 0.16, 0.07, 'triangle');
  tone(260, 0.14, 0.18, 0.07, 'triangle');
};

const playRoundComplete = () => {
  tone(523, 0, 0.14);
  tone(659, 0.12, 0.14);
  tone(784, 0.24, 0.22);
};

const playCelebrate = () => {
  [523, 659, 784, 1047].forEach((frequency, index) => {
    tone(frequency, index * 0.13, 0.3, 0.1, 'triangle');
  });
};

const unlock = () => {
  getContext();
};

const setEnabled = (value: boolean) => {
  enabled = value;
};

export const soundService = {
  playCorrect,
  playWrong,
  playRoundComplete,
  playCelebrate,
  unlock,
  setEnabled,
};
