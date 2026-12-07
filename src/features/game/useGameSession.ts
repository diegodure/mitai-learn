import { useCallback, useState } from 'react';
import { useGameStore } from '../../store/useGameStore';

export const useGameSession = (
  totalRounds: number,
  starsPerRound = 3,
  finalBonus = 5
) => {
  const addStars = useGameStore((state) => state.addStars);
  const [roundIndex, setRoundIndex] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [finished, setFinished] = useState(false);

  const completeRound = useCallback(() => {
    const isFinal = roundIndex >= totalRounds - 1;
    const reward = starsPerRound + (isFinal ? finalBonus : 0);

    addStars(reward);
    setStarsEarned((previous) => previous + reward);

    if (isFinal) {
      setFinished(true);
    } else {
      setRoundIndex((index) => index + 1);
    }
  }, [roundIndex, totalRounds, starsPerRound, finalBonus, addStars]);

  const restart = useCallback(() => {
    setRoundIndex(0);
    setStarsEarned(0);
    setFinished(false);
  }, []);

  return {
    roundIndex,
    totalRounds,
    starsEarned,
    finished,
    completeRound,
    restart,
  };
};
