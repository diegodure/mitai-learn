import { useEffect } from 'react';
import Confetti from 'react-confetti';
import { motion } from 'framer-motion';
import { Mascota } from '../../components/ui/Mascota';
import { audioService } from '../../services/audioService';
import { soundService } from '../../services/soundService';

interface CelebrationScreenProps {
  starsEarned: number;
  onRestart: () => void;
  onBack: () => void;
}

export const CelebrationScreen = ({
  starsEarned,
  onRestart,
  onBack,
}: CelebrationScreenProps) => {
  useEffect(() => {
    soundService.playCelebrate();
    audioService.speak({
      text: '¡Lo lograste! ¡Muy bien! Gracias por jugar conmigo.',
      audioId: 'fx.fin',
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-200 dark:from-slate-900 dark:to-slate-800 p-6 flex flex-col items-center justify-center relative overflow-hidden text-center">
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        numberOfPieces={260}
        recycle={false}
        colors={['#f87171', '#34d399', '#fbbf24', '#60a5fa']}
      />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/80 dark:bg-slate-800/80 rounded-3xl px-8 py-10 shadow-2xl max-w-md w-full"
      >
        <Mascota mood="happy" />
        <h1 className="text-3xl font-extrabold text-green-800 dark:text-green-200 mt-4">
          ¡Lo lograste! 🎉
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-200 mt-2">
          Ganaste {starsEarned} estrellas ⭐
        </p>

        <div className="flex flex-col gap-3 mt-8">
          <button
            onClick={onRestart}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transition-transform active:scale-95"
          >
            Jugar otra vez
          </button>
          <button
            onClick={onBack}
            className="bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-100 font-bold py-3 px-8 rounded-full text-lg shadow-md transition-transform active:scale-95"
          >
            Volver al mundo
          </button>
        </div>
      </motion.div>
    </div>
  );
};
