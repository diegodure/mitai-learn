import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

export const useScreenTime = () => {
  const { 
    currentScreenTime, 
    maxScreenTime, 
    incrementScreenTime, 
    resetScreenTime 
  } = useGameStore();

  useEffect(() => {
    if (currentScreenTime >= maxScreenTime) {
      return;
    }

    const interval = setInterval(() => {
      incrementScreenTime();
    }, 60000); 

    return () => clearInterval(interval);
  }, [currentScreenTime, maxScreenTime, incrementScreenTime]);

  const showPauseModal = currentScreenTime >= maxScreenTime;

  const handleResume = () => {
    resetScreenTime();
  };

  return {
    showPauseModal,
    handleResume,
    currentScreenTime,
    maxScreenTime,
  };
};
