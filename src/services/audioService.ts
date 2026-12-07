import meta from '../data/audio-meta.json';
import type { VoiceName } from '../store/useGameStore';
import { speechService } from './speechService';

interface SpeakOptions {
  text: string;
  audioId?: string;
}

const sets: Partial<Record<VoiceName, Set<string>>> = {};

let voice: VoiceName = 'tania';
let enabled = true;
let current: HTMLAudioElement | null = null;

const availableIds = (name: VoiceName): Set<string> => {
  if (!sets[name]) {
    sets[name] = new Set(meta.voices[name] ?? []);
  }
  return sets[name] as Set<string>;
};

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const urlFor = (audioId: string) => `${baseUrl}audio/${voice}/${audioId}.mp3`;

const has = (audioId: string) => availableIds(voice).has(audioId);

const stop = () => {
  if (current) {
    current.pause();
    current.currentTime = 0;
    current = null;
  }
  speechService.stop();
};

const play = (audioId: string): Promise<void> =>
  new Promise((resolve) => {
    if (!enabled || !has(audioId)) {
      resolve();
      return;
    }

    stop();

    const audio = new Audio(urlFor(audioId));
    current = audio;
    audio.preload = 'auto';

    const finish = () => {
      if (current === audio) current = null;
      resolve();
    };

    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', finish, { once: true });
    audio.play().catch(finish);
  });

const speak = ({ text, audioId }: SpeakOptions): Promise<void> => {
  if (!enabled) return Promise.resolve();
  if (audioId && has(audioId)) return play(audioId);
  return speechService.speak({ text });
};

const setVoice = (value: VoiceName) => {
  if (value === voice) return;
  voice = value;
  stop();
};

const setEnabled = (value: boolean) => {
  enabled = value;
  if (!value) stop();
};

export const audioService = {
  play,
  speak,
  stop,
  setVoice,
  setEnabled,
  has,
};
