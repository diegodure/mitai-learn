export type PuzzleSceneId = 'casa' | 'rio' | 'arbol';

export interface PuzzleRound {
  scene: PuzzleSceneId;
  grid: number;
  label: string;
}

export const puzzleRounds: PuzzleRound[] = [
  { scene: 'casa', grid: 2, label: 'La casita' },
  { scene: 'rio', grid: 2, label: 'El río' },
  { scene: 'arbol', grid: 3, label: 'El árbol' },
];
