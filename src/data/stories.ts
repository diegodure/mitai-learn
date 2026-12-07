import audio from './audio.json';

type AudioLineId = keyof typeof audio.lines;

const line = (id: AudioLineId): string => audio.lines[id] ?? '';

export interface StoryPage {
  audioId: AudioLineId;
  text: string;
  emojis: string[];
}

export interface Story {
  id: string;
  title: string;
  titleAudioId: AudioLineId;
  cover: string;
  palette: string;
  pages: StoryPage[];
}

const page = (id: AudioLineId, emojis: string[]): StoryPage => ({
  audioId: id,
  text: line(id),
  emojis,
});

export const stories: Story[] = [
  {
    id: 'merienda',
    title: line('cuento.merienda.title'),
    titleAudioId: 'cuento.merienda.title',
    cover: '🦫',
    palette: 'from-amber-100 to-emerald-100',
    pages: [
      page('cuento.merienda.0', ['🦫', '🌿', '☀️', '🌊']),
      page('cuento.merienda.1', ['🦫', '🐦', '🍃']),
      page('cuento.merienda.2', ['🦫', '🐦', '🍎', '🍐']),
      page('cuento.merienda.3', ['🦫', '🐦', '🎵', '💛']),
      page('cuento.merienda.4', ['🦫', '🐦', '🍎', '🌅']),
      page('cuento.merienda.5', ['🦫', '🐦', '💛', '✨']),
    ],
  },
  {
    id: 'rio',
    title: line('cuento.rio.title'),
    titleAudioId: 'cuento.rio.title',
    cover: '🌸',
    palette: 'from-sky-100 to-cyan-100',
    pages: [
      page('cuento.rio.0', ['🌸', '🌊', '🌅', '🐟']),
      page('cuento.rio.1', ['🛍️', '🌊', '🪨', '🐟']),
      page('cuento.rio.2', ['🐸', '🐢', '🌊', '🪨']),
      page('cuento.rio.3', ['🐸', '🐢', '🛍️', '🌿']),
      page('cuento.rio.4', ['🌊', '🐟', '✨', '🌸']),
      page('cuento.rio.5', ['🌸', '🌊', '🐟', '💚']),
    ],
  },
  {
    id: 'nido',
    title: line('cuento.nido.title'),
    titleAudioId: 'cuento.nido.title',
    cover: '🐦',
    palette: 'from-green-100 to-yellow-100',
    pages: [
      page('cuento.nido.0', ['🐦', '🐦', '🌳', '☀️']),
      page('cuento.nido.1', ['🐦', '🐦', '🍃', '💨']),
      page('cuento.nido.2', ['🐢', '🐦', '🐦', '🌿']),
      page('cuento.nido.3', ['🐦', '🐦', '🪹', '🌳']),
      page('cuento.nido.4', ['🐦', '🐦', '🌙', '✨']),
      page('cuento.nido.5', ['🐦', '🐦', '💛', '🌳']),
    ],
  },
];

export const getStory = (id: string) => stories.find((story) => story.id === id);
