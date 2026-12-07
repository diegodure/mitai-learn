import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

export const useTheme = () => {
  const isDarkMode = useGameStore((state) => state.isDarkMode);
  const isDyslexicFont = useGameStore((state) => state.isDyslexicFont);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkMode);
    root.classList.toggle('font-dyslexic', isDyslexicFont);
  }, [isDarkMode, isDyslexicFont]);
};
