import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { audioService } from '../../services/audioService';
import { stories, getStory } from '../../data/stories';
import { StoryReader } from './StoryReader';

interface CuentosMenuProps {
  onBack: () => void;
}

export const CuentosMenu = ({ onBack }: CuentosMenuProps) => {
  const [storyId, setStoryId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      audioService.speak({
        text: 'Elige un cuento para escuchar.',
        audioId: 'cuentos.elige',
      });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const story = storyId ? getStory(storyId) : undefined;
  if (story) {
    return <StoryReader story={story} onBack={() => setStoryId(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-100 dark:from-slate-900 dark:to-slate-800 p-6 flex flex-col items-center">
      <div className="w-full max-w-md flex items-center justify-between mb-8 bg-white/50 dark:bg-slate-800/70 p-4 rounded-full shadow-sm">
        <button
          onClick={onBack}
          aria-label="Volver al mundo"
          className="bg-white/80 dark:bg-slate-700/80 dark:text-gray-100 px-3 py-2 rounded-full shadow-md text-lg"
        >
          ⬅️
        </button>
        <h1 className="text-2xl font-extrabold text-green-800 dark:text-green-200">
          Cuenta Cuentos 📖
        </h1>
        <span className="text-2xl" aria-hidden="true">
          🦝
        </span>
      </div>

      <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-6 max-w-md">
        Elige un cuento para escuchar.
      </p>

      <div className="grid gap-5 w-full max-w-md">
        {stories.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => setStoryId(item.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center gap-4 text-left bg-gradient-to-r ${item.palette} dark:from-slate-700 dark:to-slate-600 rounded-3xl p-5 shadow-lg border-2 border-white/60 dark:border-slate-500`}
          >
            <span className="text-5xl" aria-hidden="true">
              {item.cover}
            </span>
            <span className="flex-1">
              <span className="block text-xl font-bold text-green-900 dark:text-green-100">
                {item.title}
              </span>
              <span className="block text-sm text-green-800/80 dark:text-green-200/80 mt-1">
                {item.pages.length} páginas para escuchar
              </span>
            </span>
            <span className="text-2xl" aria-hidden="true">
              ▶️
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
