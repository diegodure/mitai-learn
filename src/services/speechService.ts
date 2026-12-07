export interface SpeechOptions {
  text: string;
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
}

let cachedVoices: SpeechSynthesisVoice[] = [];
let listenerAttached = false;
let enabled = true;

const isSupported = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window;

const refreshVoices = () => {
  if (!isSupported()) return;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) cachedVoices = voices;
};

const ensureVoices = () => {
  if (!isSupported()) return;
  refreshVoices();
  if (!listenerAttached) {
    listenerAttached = true;
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }
};

const scoreVoice = (voice: SpeechSynthesisVoice): number => {
  const lang = voice.lang.toLowerCase();
  const name = voice.name.toLowerCase();

  let score = 0;
  if (lang === 'es-py') score += 60;
  else if (lang.includes('419')) score += 50;
  else if (lang.startsWith('es-ar')) score += 45;
  else if (lang.startsWith('es-mx')) score += 40;
  else if (lang.startsWith('es-us')) score += 35;
  else if (lang.startsWith('es') && lang !== 'es-es') score += 25;
  else if (lang.startsWith('es')) score += 10;
  else return -1;

  if (name.includes('natural') || name.includes('neural')) score += 20;
  if (name.includes('google')) score += 15;
  if (name.includes('microsoft')) score += 12;
  if (name.includes('female') || name.includes('mujer')) score += 3;
  if (voice.localService) score += 2;

  return score;
};

const pickVoice = (): SpeechSynthesisVoice | null => {
  if (cachedVoices.length === 0) refreshVoices();
  const ranked = cachedVoices
    .map((voice) => ({ voice, score: scoreVoice(voice) }))
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score);
  return ranked[0]?.voice ?? null;
};

const speak = (options: SpeechOptions): Promise<void> =>
  new Promise((resolve) => {
    if (!enabled || !isSupported()) {
      resolve();
      return;
    }

    ensureVoices();
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(options.text);
    utterance.lang = options.lang ?? 'es-PY';
    utterance.rate = options.rate ?? 0.97;
    utterance.pitch = options.pitch ?? 1;
    utterance.volume = options.volume ?? 1;

    const voice = pickVoice();
    if (voice) utterance.voice = voice;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };

    const timer = setTimeout(
      finish,
      Math.min(15000, 2000 + options.text.length * 90)
    );
    utterance.onend = () => {
      clearTimeout(timer);
      finish();
    };
    utterance.onerror = () => {
      clearTimeout(timer);
      finish();
    };

    synth.speak(utterance);
  });

const stop = () => {
  if (isSupported()) window.speechSynthesis.cancel();
};

const setEnabled = (value: boolean) => {
  enabled = value;
  if (!value) stop();
};

const warmUp = () => {
  ensureVoices();
};

export const speechService = {
  speak,
  stop,
  setEnabled,
  warmUp,
  isSupported,
};
