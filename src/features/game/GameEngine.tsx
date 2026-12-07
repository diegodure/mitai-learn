import { DragGame } from './DragGame';
import { SelectionGame } from './SelectionGame';
import { PuzzleGame } from './PuzzleGame';
import { type GameConfig } from '../../data/levels';

interface GameEngineProps {
  config: GameConfig;
  onBack: () => void;
}

export const GameEngine = ({ config, onBack }: GameEngineProps) => {
  if (config.type === 'selection') {
    return <SelectionGame config={config} onBack={onBack} />;
  }

  if (config.type === 'puzzle') {
    return <PuzzleGame config={config} onBack={onBack} />;
  }

  return <DragGame config={config} onBack={onBack} />;
};
