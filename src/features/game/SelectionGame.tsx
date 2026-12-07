import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameShell } from '../../components/ui/GameShell';
import { Mascota, type MascotaMood } from '../../components/ui/Mascota';
import { CelebrationScreen } from './CelebrationScreen';
import { useGameSession } from './useGameSession';
import { audioService } from '../../services/audioService';
import { soundService } from '../../services/soundService';
import { type GameConfig, type GameRound } from '../../data/levels';
import { animals, shuffle, type Animal } from '../../data/animals';

const buildAnimalRounds = (count: number): GameRound[] => {
  const targets = shuffle(animals).slice(0, count);

  return targets.map((target) => {
    const distractors = shuffle(
      animals.filter((animal) => animal.es !== target.es)
    ).slice(0, 3);

    const options = shuffle<Animal>([target, ...distractors]).map((animal) => ({
      emoji: animal.emoji,
      isCorrect: animal.es === target.es,
      label: animal.es,
    }));

    return {
      instruction: `Toca el ${target.es}. En guaraní: ${target.gn}.`,
      audioId: `animal.${target.key}`,
      feedbackAudioId: `fx.es.${target.key}`,
      selectionOptions: options,
    };
  });
};

interface SelectionRoundProps {
  round: GameRound;
  onComplete: () => void;
}

const SelectionRound = ({ round, onComplete }: SelectionRoundProps) => {
  const options = round.selectionOptions ?? [];
  const instruction = round.instruction ?? 'Toca el animal que te digo.';
  const correctLabel = options.find((option) => option.isCorrect)?.label ?? 'animal';

  const [finished, setFinished] = useState(false);
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);
  const [mood, setMood] = useState<MascotaMood>('idle');

  const wrongTimer = useRef<number | null>(null);
  const moodTimer = useRef<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      audioService.speak({ text: instruction, audioId: round.audioId });
    }, 400);
    return () => clearTimeout(timer);
  }, [instruction, round.audioId]);

  useEffect(() => {
    if (!finished) return;
    const timer = setTimeout(onComplete, 1300);
    return () => clearTimeout(timer);
  }, [finished, onComplete]);

  useEffect(
    () => () => {
      if (wrongTimer.current) clearTimeout(wrongTimer.current);
      if (moodTimer.current) clearTimeout(moodTimer.current);
    },
    []
  );

  const handleOptionClick = (index: number, isCorrect: boolean) => {
    if (finished) return;

    if (isCorrect) {
      setFinished(true);
      setMood('happy');
      soundService.playRoundComplete();
      audioService.speak({
        text: `¡Muy bien! Es el ${correctLabel}.`,
        audioId: round.feedbackAudioId,
      });
      return;
    }

    setWrongIndex(index);
    soundService.playWrong();
    audioService.speak({ text: 'Casi. Prueba otra vez.', audioId: 'fx.prueba' });
    setMood('encourage');

    if (wrongTimer.current) clearTimeout(wrongTimer.current);
    wrongTimer.current = window.setTimeout(() => setWrongIndex(null), 700);
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood('idle'), 1300);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center">
      <Mascota mood={mood} />
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 text-center">
        ¿Quién es?
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 text-center mt-1 mb-6">
        {instruction}
      </p>

      <div className="grid grid-cols-2 gap-4 md:gap-8 max-w-2xl">
        {options.map((option, index) => (
          <motion.button
            key={`${option.emoji}-${index}`}
            onClick={() => handleOptionClick(index, option.isCorrect)}
            disabled={finished}
            animate={
              wrongIndex === index ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }
            }
            transition={{ duration: 0.4 }}
            aria-label={option.label}
            className={`
              w-32 h-32 md:w-44 md:h-44 rounded-3xl shadow-xl flex items-center justify-center text-6xl md:text-8xl
              bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors
              ${wrongIndex === index ? 'border-4 border-red-400' : 'border-4 border-transparent'}
              ${finished && option.isCorrect ? 'ring-4 ring-green-400' : ''}
            `}
          >
            {option.emoji}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="mt-8 text-2xl font-bold text-green-700 dark:text-green-300 bg-white dark:bg-slate-800 px-8 py-3 rounded-full shadow-lg"
          >
            ¡Es el {correctLabel}! 🎉
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface SelectionGameProps {
  config: GameConfig;
  onBack: () => void;
}

export const SelectionGame = ({ config, onBack }: SelectionGameProps) => {
  const rounds = useMemo(() => buildAnimalRounds(3), []);
  const session = useGameSession(rounds.length);
  const round = rounds[session.roundIndex];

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
      instruction={round.instruction ?? config.instruction}
      audioId={round.audioId ?? config.audioId}
      roundIndex={session.roundIndex}
      totalRounds={session.totalRounds}
      onBack={onBack}
    >
      <SelectionRound
        key={session.roundIndex}
        round={round}
        onComplete={session.completeRound}
      />
    </GameShell>
  );
};
