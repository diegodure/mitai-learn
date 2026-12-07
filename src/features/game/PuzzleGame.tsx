import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameShell } from '../../components/ui/GameShell';
import { Mascota, type MascotaMood } from '../../components/ui/Mascota';
import { CelebrationScreen } from './CelebrationScreen';
import { PuzzleScene } from './PuzzleScene';
import { useGameSession } from './useGameSession';
import { audioService } from '../../services/audioService';
import { soundService } from '../../services/soundService';
import { shuffle } from '../../data/animals';
import { puzzleRounds, type PuzzleRound } from '../../data/puzzles';
import { type GameConfig } from '../../data/levels';

const makeArrangement = (grid: number): number[] => {
  const total = grid * grid;
  const solved = Array.from({ length: total }, (_, index) => index);
  let arrangement = shuffle(solved);
  if (arrangement.every((piece, index) => piece === index)) {
    arrangement = [...arrangement.slice(1), arrangement[0]];
  }
  return arrangement;
};

interface PuzzleBoardProps {
  round: PuzzleRound;
  index: number;
  onComplete: () => void;
}

const PuzzleBoard = ({ round, index, onComplete }: PuzzleBoardProps) => {
  const { grid, scene, label } = round;
  const cell = 100 / grid;
  const total = grid * grid;

  const [arrangement, setArrangement] = useState<number[]>(() =>
    makeArrangement(grid)
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [mood, setMood] = useState<MascotaMood>('idle');

  const completeTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (completeTimer.current) clearTimeout(completeTimer.current);
    },
    []
  );

  const finish = () => {
    setSolved(true);
    setMood('happy');
    soundService.playRoundComplete();
    audioService.speak({
      text: '¡Armaste el dibujo! ¡Qué bien!',
      audioId: 'puzzle.win',
    });
    completeTimer.current = window.setTimeout(onComplete, 1500);
  };

  const handleTile = (position: number) => {
    if (solved) return;

    if (selected === null) {
      setSelected(position);
      return;
    }

    if (selected === position) {
      setSelected(null);
      return;
    }

    const next = [...arrangement];
    [next[selected], next[position]] = [next[position], next[selected]];
    setArrangement(next);
    setSelected(null);
    soundService.playCorrect();

    if (next.every((piece, slot) => piece === slot)) {
      finish();
    }
  };

  const correctCount = arrangement.filter(
    (piece, slot) => piece === slot
  ).length;

  return (
    <div className="w-full max-w-3xl flex flex-col items-center">
      <div className="flex flex-col items-center mb-3">
        <Mascota mood={mood} />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 text-center">
          {label}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center mt-1">
          Toca dos piezas para cambiarlas de lugar.
        </p>
        <p className="mt-1 text-sm font-semibold text-green-700 dark:text-green-300">
          {correctCount} de {total} piezas en su lugar
        </p>
      </div>

      <div className="w-full flex justify-end mb-2">
        <button
          onClick={() => setShowPreview((value) => !value)}
          aria-pressed={showPreview}
          className="bg-white/80 dark:bg-slate-700/80 dark:text-gray-100 px-4 py-2 rounded-full shadow-md text-sm font-semibold"
        >
          {showPreview ? '🙈 Ocultar el dibujo' : '👁️ Ver el dibujo'}
        </button>
      </div>

      <div className="w-full flex justify-center items-start gap-4">
        <div
          className="grid w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-xl bg-white/60 dark:bg-slate-800/60 p-1"
          style={{ gridTemplateColumns: `repeat(${grid}, minmax(0, 1fr))` }}
        >
          {arrangement.map((piece, position) => {
            const row = Math.floor(piece / grid);
            const col = piece % grid;
            const isSelected = selected === position;
            const isHome = piece === position;

            return (
              <motion.button
                key={`${index}-${position}`}
                onClick={() => handleTile(position)}
                whileTap={{ scale: 0.96 }}
                aria-label={`Pieza ${piece + 1}`}
                className={`relative aspect-square overflow-hidden rounded-md border-2 transition-colors ${
                  isSelected
                    ? 'border-amber-400 ring-2 ring-amber-300'
                    : isHome
                      ? 'border-green-400/70'
                      : 'border-white/70 dark:border-slate-500/70'
                }`}
              >
                <PuzzleScene
                  scene={scene}
                  viewBox={`${col * cell} ${row * cell} ${cell} ${cell}`}
                  className="w-full h-full pointer-events-none"
                />
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {showPreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="hidden sm:block w-24 rounded-xl overflow-hidden shadow-lg border-2 border-white/80"
              aria-hidden="true"
            >
              <PuzzleScene scene={scene} className="w-full h-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

interface PuzzleGameProps {
  config: GameConfig;
  onBack: () => void;
}

export const PuzzleGame = ({ config, onBack }: PuzzleGameProps) => {
  const rounds = puzzleRounds;
  const session = useGameSession(rounds.length);

  useEffect(() => {
    const timer = setTimeout(() => {
      audioService.speak({
        text: config.instruction,
        audioId: config.audioId ?? 'puzzle.instr',
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [session.roundIndex, config.instruction, config.audioId]);

  if (session.finished) {
    return (
      <CelebrationScreen
        starsEarned={session.starsEarned}
        onRestart={session.restart}
        onBack={onBack}
      />
    );
  }

  return (
    <GameShell
      instruction={config.instruction}
      audioId={config.audioId ?? 'puzzle.instr'}
      roundIndex={session.roundIndex}
      totalRounds={session.totalRounds}
      onBack={onBack}
    >
      <PuzzleBoard
        key={session.roundIndex}
        round={rounds[session.roundIndex]}
        index={session.roundIndex}
        onComplete={session.completeRound}
      />
    </GameShell>
  );
};
