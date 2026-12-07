export type ItemColor = 'red' | 'green' | 'yellow' | 'brown';
export type ItemSize = 'small' | 'medium' | 'large';

export interface GameItem {
  id: string;
  emoji: string;
  color?: ItemColor;
  size?: ItemSize;
  isRotten?: boolean;
}

export interface GameContainer {
  id: string;
  label: string;
  accepts: string;
  shape?: 'circle' | 'ground';
}

export interface SelectionOption {
  emoji: string;
  isCorrect: boolean;
  label?: string;
}

export interface GameRound {
  instruction?: string;
  audioId?: string;
  feedbackAudioId?: string;
  targetNumber?: number;
  items?: GameItem[];
  containers?: GameContainer[];
  selectionOptions?: SelectionOption[];
}

export type GameType = 'counting' | 'classification' | 'selection' | 'puzzle';

export interface GameConfig {
  id: string;
  type: GameType;
  title: string;
  instruction: string;
  audioId?: string;
  targetNumber?: number;
  items: GameItem[];
  containers: GameContainer[];
  selectionOptions?: SelectionOption[];
  rounds?: GameRound[];
}

const MANZANAS = (count: number): GameItem[] =>
  Array.from({ length: count }, (_, i) => ({ id: `m${i + 1}`, emoji: '🍎' }));

const CANASTO: GameContainer[] = [
  { id: 'canasto', label: 'Canasto', accepts: 'all' },
];

export const levels: GameConfig[] = [
  {
    id: 'contar-manzanas',
    type: 'counting',
    title: '¡Cuenta las manzanas!',
    instruction: 'Arrastra las manzanas al canasto. ¡Tú puedes!',
    items: MANZANAS(5),
    containers: CANASTO,
    rounds: [
      {
        instruction: 'Arrastra dos manzanas al canasto.',
        audioId: 'contar.1',
        targetNumber: 2,
        items: MANZANAS(5),
        containers: CANASTO,
      },
      {
        instruction: 'Ahora, arrastra tres manzanas al canasto.',
        audioId: 'contar.2',
        targetNumber: 3,
        items: MANZANAS(6),
        containers: CANASTO,
      },
      {
        instruction: '¡Muy bien! Ahora arrastra cuatro manzanas.',
        audioId: 'contar.3',
        targetNumber: 4,
        items: MANZANAS(6),
        containers: CANASTO,
      },
    ],
  },
  {
    id: 'clasificar-colores',
    type: 'classification',
    title: '¡Clasifica las frutas!',
    instruction: 'Pon cada fruta en el canasto de su color.',
    items: [
      { id: 'r1', emoji: '🍎', color: 'red' },
      { id: 'g1', emoji: '🍏', color: 'green' },
    ],
    containers: [
      { id: 'red-container', label: 'Rojo', accepts: 'red' },
      { id: 'green-container', label: 'Verde', accepts: 'green' },
    ],
    rounds: [
      {
        instruction: 'Pon las manzanas rojas con las rojas y las verdes con las verdes.',
        audioId: 'colores.1',
        items: [
          { id: 'r1', emoji: '🍎', color: 'red' },
          { id: 'r2', emoji: '🍎', color: 'red' },
          { id: 'g1', emoji: '🍏', color: 'green' },
          { id: 'g2', emoji: '🍏', color: 'green' },
        ],
        containers: [
          { id: 'red-container', label: 'Rojo', accepts: 'red' },
          { id: 'green-container', label: 'Verde', accepts: 'green' },
        ],
      },
      {
        instruction: '¡Genial! Clasifica estas frutas por color.',
        audioId: 'colores.2',
        items: [
          { id: 'r1', emoji: '🍎', color: 'red' },
          { id: 'r2', emoji: '🍎', color: 'red' },
          { id: 'r3', emoji: '🍎', color: 'red' },
          { id: 'g1', emoji: '🍏', color: 'green' },
          { id: 'g2', emoji: '🍏', color: 'green' },
          { id: 'g3', emoji: '🍏', color: 'green' },
        ],
        containers: [
          { id: 'red-container', label: 'Rojo', accepts: 'red' },
          { id: 'green-container', label: 'Verde', accepts: 'green' },
        ],
      },
      {
        instruction: 'Ahora hay tres colores. ¡Tú puedes!',
        audioId: 'colores.3',
        items: [
          { id: 'r1', emoji: '🍎', color: 'red' },
          { id: 'r2', emoji: '🍎', color: 'red' },
          { id: 'g1', emoji: '🍏', color: 'green' },
          { id: 'g2', emoji: '🍏', color: 'green' },
          { id: 'y1', emoji: '🍋', color: 'yellow' },
          { id: 'y2', emoji: '🍋', color: 'yellow' },
        ],
        containers: [
          { id: 'red-container', label: 'Rojo', accepts: 'red' },
          { id: 'green-container', label: 'Verde', accepts: 'green' },
          { id: 'yellow-container', label: 'Amarillo', accepts: 'yellow' },
        ],
      },
    ],
  },
  {
    id: 'clasificar-tamanos',
    type: 'classification',
    title: '¡Ordena las manzanas!',
    instruction: 'Pon cada manzana en el canasto de su tamaño.',
    items: [
      { id: 'large-1', emoji: '🍎', size: 'large' },
      { id: 'small-1', emoji: '🍎', size: 'small' },
    ],
    containers: [
      { id: 'big-container', label: 'Grande', accepts: 'large' },
      { id: 'small-container', label: 'Pequeño', accepts: 'small' },
    ],
    rounds: [
      {
        instruction: 'Pon las manzanas grandes con las grandes y las pequeñas con las pequeñas.',
        audioId: 'tamanos.1',
        items: [
          { id: 'large-1', emoji: '🍎', size: 'large' },
          { id: 'large-2', emoji: '🍎', size: 'large' },
          { id: 'small-1', emoji: '🍎', size: 'small' },
          { id: 'small-2', emoji: '🍎', size: 'small' },
        ],
        containers: [
          { id: 'big-container', label: 'Grande', accepts: 'large' },
          { id: 'small-container', label: 'Pequeño', accepts: 'small' },
        ],
      },
      {
        instruction: '¡Bien! Ahora también hay manzanas medianas.',
        audioId: 'tamanos.2',
        items: [
          { id: 'large-1', emoji: '🍎', size: 'large' },
          { id: 'large-2', emoji: '🍎', size: 'large' },
          { id: 'medium-1', emoji: '🍎', size: 'medium' },
          { id: 'medium-2', emoji: '🍎', size: 'medium' },
          { id: 'small-1', emoji: '🍎', size: 'small' },
          { id: 'small-2', emoji: '🍎', size: 'small' },
        ],
        containers: [
          { id: 'big-container', label: 'Grande', accepts: 'large' },
          { id: 'medium-container', label: 'Mediano', accepts: 'medium' },
          { id: 'small-container', label: 'Pequeño', accepts: 'small' },
        ],
      },
      {
        instruction: 'Última ronda. Ordena todas las manzanas por tamaño.',
        audioId: 'tamanos.3',
        items: [
          { id: 'large-1', emoji: '🍎', size: 'large' },
          { id: 'large-2', emoji: '🍎', size: 'large' },
          { id: 'medium-1', emoji: '🍎', size: 'medium' },
          { id: 'medium-2', emoji: '🍎', size: 'medium' },
          { id: 'small-1', emoji: '🍎', size: 'small' },
          { id: 'small-2', emoji: '🍎', size: 'small' },
        ],
        containers: [
          { id: 'big-container', label: 'Grande', accepts: 'large' },
          { id: 'medium-container', label: 'Mediano', accepts: 'medium' },
          { id: 'small-container', label: 'Pequeño', accepts: 'small' },
        ],
      },
    ],
  },
  {
    id: 'seleccionar-animal',
    type: 'selection',
    title: '¡Encuentra al animal!',
    instruction: 'Toca el animal que te digo.',
    items: [],
    containers: [],
  },
  {
    id: 'sacar-podridas',
    type: 'classification',
    title: '¡Separa las manzanas!',
    instruction: 'Las manzanas que ya no están frescas van al basurero.',
    items: [
      { id: 'good-1', emoji: '🍎', color: 'red' },
      { id: 'bad-1', emoji: '🍎', color: 'brown', isRotten: true },
    ],
    containers: [
      { id: 'good-container', label: 'Frescas', accepts: 'red' },
      { id: 'bad-container', label: 'Basurero', accepts: 'brown' },
    ],
    rounds: [
      {
        instruction: 'Ayúdame a separar las manzanas frescas de las que ya no están frescas.',
        audioId: 'podridas.1',
        items: [
          { id: 'good-1', emoji: '🍎', color: 'red' },
          { id: 'good-2', emoji: '🍎', color: 'red' },
          { id: 'bad-1', emoji: '🍎', color: 'brown', isRotten: true },
          { id: 'bad-2', emoji: '🍎', color: 'brown', isRotten: true },
        ],
        containers: [
          { id: 'good-container', label: 'Frescas', accepts: 'red' },
          { id: 'bad-container', label: 'Basurero', accepts: 'brown' },
        ],
      },
      {
        instruction: '¡Muy bien! Ahora hay más manzanas para separar.',
        audioId: 'podridas.2',
        items: [
          { id: 'good-1', emoji: '🍎', color: 'red' },
          { id: 'good-2', emoji: '🍎', color: 'red' },
          { id: 'good-3', emoji: '🍎', color: 'red' },
          { id: 'bad-1', emoji: '🍎', color: 'brown', isRotten: true },
          { id: 'bad-2', emoji: '🍎', color: 'brown', isRotten: true },
          { id: 'bad-3', emoji: '🍎', color: 'brown', isRotten: true },
        ],
        containers: [
          { id: 'good-container', label: 'Frescas', accepts: 'red' },
          { id: 'bad-container', label: 'Basurero', accepts: 'brown' },
        ],
      },
      {
        instruction: 'Última ronda. ¡Gracias por ayudar a cuidar la comida!',
        audioId: 'podridas.3',
        items: [
          { id: 'good-1', emoji: '🍎', color: 'red' },
          { id: 'good-2', emoji: '🍎', color: 'red' },
          { id: 'good-3', emoji: '🍎', color: 'red' },
          { id: 'good-4', emoji: '🍎', color: 'red' },
          { id: 'bad-1', emoji: '🍎', color: 'brown', isRotten: true },
          { id: 'bad-2', emoji: '🍎', color: 'brown', isRotten: true },
        ],
        containers: [
          { id: 'good-container', label: 'Frescas', accepts: 'red' },
          { id: 'bad-container', label: 'Basurero', accepts: 'brown' },
        ],
      },
    ],
  },
  {
    id: 'del-arbol-al-suelo',
    type: 'classification',
    title: '¡Las manzanas caen del árbol!',
    instruction: 'Arrastra las manzanas del árbol al suelo.',
    items: [
      { id: 'tree-1', emoji: '🍎', color: 'red' },
    ],
    containers: [
      { id: 'floor-container', label: 'Suelo', accepts: 'all', shape: 'ground' },
    ],
    rounds: [
      {
        instruction: 'El árbol está arriba. Lleva las manzanas al suelo.',
        audioId: 'arbol.1',
        items: [
          { id: 'tree-1', emoji: '🍎', color: 'red' },
          { id: 'tree-2', emoji: '🍎', color: 'red' },
          { id: 'tree-3', emoji: '🍏', color: 'green' },
        ],
        containers: [
          { id: 'floor-container', label: 'Suelo', accepts: 'all', shape: 'ground' },
        ],
      },
      {
        instruction: '¡Bien! Ahora caen más manzanas.',
        audioId: 'arbol.2',
        items: [
          { id: 'tree-1', emoji: '🍎', color: 'red' },
          { id: 'tree-2', emoji: '🍎', color: 'red' },
          { id: 'tree-3', emoji: '🍏', color: 'green' },
          { id: 'tree-4', emoji: '🍎', color: 'red' },
        ],
        containers: [
          { id: 'floor-container', label: 'Suelo', accepts: 'all', shape: 'ground' },
        ],
      },
      {
        instruction: 'Última ronda. Lleva todas las manzanas al suelo.',
        audioId: 'arbol.3',
        items: [
          { id: 'tree-1', emoji: '🍎', color: 'red' },
          { id: 'tree-2', emoji: '🍎', color: 'red' },
          { id: 'tree-3', emoji: '🍏', color: 'green' },
          { id: 'tree-4', emoji: '🍎', color: 'red' },
          { id: 'tree-5', emoji: '🍏', color: 'green' },
        ],
        containers: [
          { id: 'floor-container', label: 'Suelo', accepts: 'all', shape: 'ground' },
        ],
      },
    ],
  },
  {
    id: 'rompecabezas',
    type: 'puzzle',
    title: '¡Arma el dibujo!',
    instruction: 'Toca dos piezas para cambiarlas de lugar y arma el dibujo.',
    audioId: 'puzzle.instr',
    items: [],
    containers: [],
  },
];
