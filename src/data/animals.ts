export interface Animal {
  key: string;
  emoji: string;
  es: string;
  gn: string;
}

export const animals: Animal[] = [
  { key: 'leon', emoji: '🦁', es: 'león', gn: 'leõ' },
  { key: 'perro', emoji: '🐶', es: 'perro', gn: 'jagua' },
  { key: 'gato', emoji: '🐱', es: 'gato', gn: 'mbarakaja' },
  { key: 'vaca', emoji: '🐮', es: 'vaca', gn: 'vaka' },
  { key: 'pajaro', emoji: '🐦', es: 'pájaro', gn: 'guyra' },
  { key: 'tortuga', emoji: '🐢', es: 'tortuga', gn: 'karumbe' },
  { key: 'mono', emoji: '🐵', es: 'mono', gn: "ka'i" },
];

export const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);
