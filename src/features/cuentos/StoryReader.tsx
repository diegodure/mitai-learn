import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { audioService } from '../../services/audioService';
import { soundService } from '../../services/soundService';
import { useGameStore } from '../../store/useGameStore';
import { type Story } from '../../data/stories';

const POSITIONS = [
  { left: '16%', top: '22%' },
  { left: '62%', top: '14%' },
  { left: '24%', top: '58%' },
  { left: '64%', top: '58%' },
];

interface StoryReaderProps {
  story: Story;
  onBack: () => void;
}

export const StoryReader = ({ story, onBack }: StoryReaderProps) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReducedMotion();
  const addStars = useGameStore((state) => state.addStars);
  const awarded = useRef(false);

  const page = story.pages[pageIndex];
  const isLast = pageIndex === story.pages.length - 1;

  useEffect(() => () => audioService.stop(), []);

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => {
      audioService.speak({ text: page.text, audioId: page.audioId });
    }, 350);
    return () => clearTimeout(timer);
  }, [page, finished]);

  useEffect(() => {
    if (!finished || awarded.current) return;
    awarded.current = true;
    addStars(5);
    soundService.playCelebrate();
    audioService.speak({
      text: '¡Qué lindo cuento! Gracias por escuchar conmigo.',
      audioId: 'cuentos.fin',
    });
  }, [finished, addStars]);

  const next = () => {
    if (isLast) {
      setFinished(true);
    } else {
      setPageIndex((index) => index + 1);
    }
  };

  const repeat = () => {
    audioService.speak({ text: page.text, audioId: page.audioId });
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-200 dark:from-slate-900 dark:to-slate-800 p-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/80 dark:bg-slate-800/90 rounded-3xl px-8 py-10 shadow-2xl max-w-md w-full"
        >
          <div className="text-7xl mb-2" aria-hidden="true">
            📖✨
          </div>
          <h2 className="text-3xl font-extrabold text-green-800 dark:text-green-200">
            ¡Cuento terminado!
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 mt-3">
            ¡Qué lindo cuento! Gracias por escuchar conmigo.
          </p>
          <p className="text-xl font-bold text-yellow-600 dark:text-yellow-300 mt-4">
            ⭐ Ganaste 5 estrellas
          </p>
          <div className="flex flex-col gap-3 mt-8">
            <button
              onClick={() => {
                setFinished(false);
                setPageIndex(0);
              }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transition-transform active:scale-95"
            >
              Releer el cuento
            </button>
            <button
              onClick={onBack}
              className="bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-100 font-bold py-3 px-8 rounded-full text-lg shadow-md transition-transform active:scale-95"
            >
              Escuchar otro cuento
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${story.palette} dark:from-slate-900 dark:to-slate-800 p-4 md:p-6 flex flex-col items-center`}
    >
      <div className="w-full max-w-2xl flex items-center justify-between gap-3 mb-6">
        <button
          onClick={onBack}
          aria-label="Volver a los cuentos"
          className="bg-white/80 dark:bg-slate-700/80 dark:text-gray-100 px-3 py-2 rounded-full shadow-md text-lg"
        >
          ⬅️
        </button>

        <div className="flex items-center gap-2">
          {story.pages.map((_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full transition-colors ${
                index < pageIndex
                  ? 'bg-green-500'
                  : index === pageIndex
                    ? 'bg-amber-400 scale-125'
                    : 'bg-white/80 dark:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <button
          onClick={repeat}
          aria-label="Escuchar la página otra vez"
          className="bg-white/80 dark:bg-slate-700/80 p-2 rounded-full shadow-sm text-lg"
        >
          🔊
        </button>
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-green-800 dark:text-green-200 text-center mb-4">
        {story.title}
      </h1>

      <div className="relative w-full max-w-xl aspect-[4/3] rounded-[2rem] bg-white/55 dark:bg-slate-800/60 shadow-inner overflow-hidden mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={pageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {page.emojis.map((emoji, index) => (
              <motion.span
                key={`${pageIndex}-${emoji}-${index}`}
                className="absolute text-5xl md:text-7xl select-none"
                style={POSITIONS[index % POSITIONS.length]}
                initial={reduceMotion ? undefined : { opacity: 0, scale: 0.4 }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -10, 0],
                        rotate: [0, index % 2 === 0 ? -4 : 4, 0],
                      }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: { duration: 0.4, delay: index * 0.12 },
                        scale: { duration: 0.4, delay: index * 0.12 },
                        y: {
                          duration: 2.4 + index * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                        rotate: {
                          duration: 3 + index * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }
                }
                aria-hidden="true"
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full max-w-xl bg-white/75 dark:bg-slate-800/80 rounded-3xl px-6 py-5 shadow-lg">
        <p
          className="text-xl md:text-2xl text-gray-800 dark:text-gray-100 text-center leading-relaxed"
          aria-live="polite"
        >
          {page.text}
        </p>
      </div>

      <div className="w-full max-w-xl flex flex-col sm:flex-row gap-3 mt-6">
        <button
          onClick={() => setPageIndex((index) => Math.max(0, index - 1))}
          disabled={pageIndex === 0}
          className="flex-1 bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-100 font-bold py-3 px-6 rounded-full text-lg shadow-md transition-transform active:scale-95 disabled:opacity-40"
        >
          ⬅️ Atrás
        </button>
        <button
          onClick={next}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg transition-transform active:scale-95"
        >
          {isLast ? '✨ Terminar' : 'Siguiente ➡️'}
        </button>
      </div>
    </div>
  );
};
