import { useEffect, useRef, useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { motion, AnimatePresence } from 'framer-motion';
import { Arrastrable } from '../../components/ui/Arrastrable';
import { Contenedor } from '../../components/ui/Contenedor';
import { Mascota, type MascotaMood } from '../../components/ui/Mascota';
import { type GameRound } from '../../data/levels';
import { audioService } from '../../services/audioService';
import { soundService } from '../../services/soundService';

const NUMEROS = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'];

const colorForContainer = (
  accepts: string
): 'red' | 'green' | 'blue' | 'brown' | 'gray' | 'yellow' => {
  switch (accepts) {
    case 'red':
      return 'red';
    case 'green':
      return 'green';
    case 'blue':
      return 'blue';
    case 'brown':
      return 'brown';
    case 'yellow':
      return 'yellow';
    case 'large':
      return 'blue';
    case 'medium':
      return 'green';
    case 'small':
      return 'red';
    default:
      return 'gray';
  }
};

const sizeForContainer = (accepts: string): 'small' | 'medium' | 'large' => {
  if (accepts === 'large') return 'large';
  if (accepts === 'small') return 'small';
  return 'medium';
};

interface DragRoundProps {
  round: GameRound;
  gameId: string;
  title: string;
  onComplete: () => void;
}

export const DragRound = ({ round, gameId, title, onComplete }: DragRoundProps) => {
  const items = round.items ?? [];
  const containers = round.containers ?? [];
  const target = round.targetNumber;
  const isCounting = typeof target === 'number';
  const instruction = round.instruction ?? 'Ayúdame a completar la ronda.';

  const [placedItems, setPlacedItems] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [roundWon, setRoundWon] = useState(false);
  const [mood, setMood] = useState<MascotaMood>('idle');

  const feedbackTimer = useRef<number | null>(null);
  const moodTimer = useRef<number | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      audioService.speak({ text: instruction, audioId: round.audioId });
    }, 400);
    return () => clearTimeout(timer);
  }, [instruction, round.audioId]);

  useEffect(() => {
    if (!roundWon) return;
    const timer = setTimeout(onComplete, 1300);
    return () => clearTimeout(timer);
  }, [roundWon, onComplete]);

  useEffect(
    () => () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
      if (moodTimer.current) clearTimeout(moodTimer.current);
    },
    []
  );

  const flashFeedback = (message: string) => {
    setFeedback(message);
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 2000);
  };

  const encourage = () => {
    setMood('encourage');
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood('idle'), 1300);
  };

  const finishRound = () => {
    setRoundWon(true);
    setMood('happy');
    soundService.playRoundComplete();
    audioService.speak({ text: '¡Ronda completada!', audioId: 'fx.ronda' });
  };

  const place = (itemId: string, containerId: string) => {
    if (roundWon || placedItems.includes(itemId)) return;

    const item = items.find((candidate) => candidate.id === itemId);
    const container = containers.find((candidate) => candidate.id === containerId);
    if (!item || !container) return;

    const accepted =
      container.accepts === 'all' ||
      container.accepts === item.color ||
      container.accepts === item.size;

    if (!accepted) {
      flashFeedback('Casi… prueba en otro lado. ¡Tú puedes!');
      audioService.speak({ text: 'Casi. Mira bien y prueba otra vez.', audioId: 'fx.casi' });
      soundService.playWrong();
      encourage();
      return;
    }

    const next = [...placedItems, itemId];
    setPlacedItems(next);
    setSelectedId(null);
    soundService.playCorrect();

    if (isCounting) {
      const word = NUMEROS[next.length - 1] ?? `${next.length}`;
      audioService.speak({
        text: `¡${word}!`,
        audioId: `fx.numero.${next.length}`,
      });
      if (next.length === target) finishRound();
    } else if (next.length === items.length) {
      finishRound();
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setOverId(null);
    const { over, active } = event;
    if (!over) return;
    place(active.id as string, over.id as string);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center">
      <div className="flex flex-col items-center mb-4">
        <Mascota mood={mood} />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 text-center">
          {title}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center mt-1">
          {instruction}
        </p>
        {isCounting && (
          <div className="mt-2 text-xl font-bold text-green-700 dark:text-green-300">
            {placedItems.length} de {target}
          </div>
        )}
      </div>

      {isCounting && (
        <motion.div
          key={`${gameId}-${target}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-7xl font-extrabold text-red-500 drop-shadow-lg mb-4"
        >
          {target}
        </motion.div>
      )}

      <DndContext
        sensors={sensors}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setOverId(null)}
        onDragOver={(event) => setOverId((event.over?.id as string) ?? null)}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
          <div
            className={`flex flex-wrap gap-3 justify-center max-w-[280px] min-h-[140px] items-center p-4 rounded-2xl relative ${
              gameId === 'del-arbol-al-suelo'
                ? 'bg-green-200/50 dark:bg-green-900/40 border-4 border-green-300 dark:border-green-700'
                : 'bg-white/50 dark:bg-slate-700/40'
            }`}
          >
            {gameId === 'del-arbol-al-suelo' && (
              <div className="absolute -top-6 text-4xl" aria-hidden="true">
                🌳
              </div>
            )}
            {items
              .filter((item) => !placedItems.includes(item.id))
              .map((item) => (
                <Arrastrable
                  key={item.id}
                  id={item.id}
                  emoji={item.emoji}
                  size={item.size}
                  isRotten={item.isRotten}
                  disabled={roundWon}
                  selected={selectedId === item.id}
                  onSelect={(id) =>
                    setSelectedId((current) => (current === id ? null : id))
                  }
                />
              ))}
          </div>

          <div className="flex gap-6 flex-wrap justify-center items-end">
            {containers.map((container) => (
              <Contenedor
                key={container.id}
                id={container.id}
                label={container.label}
                isOver={overId === container.id}
                color={colorForContainer(container.accepts)}
                size={sizeForContainer(container.accepts)}
                shape={container.shape}
                onClick={() => {
                  if (selectedId) place(selectedId, container.id);
                }}
              >
                {placedItems
                  .filter((id) => {
                    const item = items.find((candidate) => candidate.id === id);
                    return (
                      container.accepts === 'all' ||
                      item?.color === container.accepts ||
                      item?.size === container.accepts
                    );
                  })
                  .map((id) => {
                    const item = items.find((candidate) => candidate.id === id);
                    return (
                      <motion.div
                        key={id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={
                          item?.size === 'large'
                            ? 'text-6xl'
                            : item?.size === 'small'
                              ? 'text-3xl'
                              : 'text-4xl'
                        }
                      >
                        {item?.emoji}
                      </motion.div>
                    );
                  })}
              </Contenedor>
            ))}
          </div>
        </div>
      </DndContext>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="mt-6 bg-yellow-200 text-yellow-800 font-bold px-6 py-2 rounded-full shadow-md"
          >
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
