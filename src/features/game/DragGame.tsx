import { useMemo } from 'react';
import { GameShell } from '../../components/ui/GameShell';
import { CelebrationScreen } from './CelebrationScreen';
import { DragRound } from './DragRound';
import { useGameSession } from './useGameSession';
import { type GameConfig, type GameRound } from '../../data/levels';

const buildRounds = (config: GameConfig): GameRound[] => {
  if (config.rounds && config.rounds.length > 0) return config.rounds;
  return [
    {
      instruction: config.instruction,
      targetNumber: config.targetNumber,
      items: config.items,
      containers: config.containers,
    },
  ];
};

interface DragGameProps {
  config: GameConfig;
  onBack: () => void;
}

export const DragGame = ({ config, onBack }: DragGameProps) => {
  const rounds = useMemo(() => buildRounds(config), [config]);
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
      <DragRound
        key={session.roundIndex}
        round={round}
        gameId={config.id}
        title={config.title}
        onComplete={session.completeRound}
      />
    </GameShell>
  );
};
