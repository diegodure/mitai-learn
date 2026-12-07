import { type ReactNode } from 'react';
import { audioService } from '../../services/audioService';
import { useGameStore } from '../../store/useGameStore';

interface GameShellProps {
  instruction: string;
  audioId?: string;
  roundIndex: number;
  totalRounds: number;
  onBack: () => void;
  children: ReactNode;
}

export const GameShell = ({
  instruction,
  audioId,
  roundIndex,
  totalRounds,
  onBack,
  children,
}: GameShellProps) => {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const toggleSound = useGameStore((state) => state.toggleSound);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-200 dark:from-slate-900 dark:to-slate-800 p-4 md:p-6 flex flex-col items-center relative overflow-hidden">
      <div className="w-full max-w-3xl flex items-center justify-between gap-3 mb-4">
        <button
          onClick={onBack}
          aria-label="Volver al mundo"
          className="bg-white/80 dark:bg-slate-700/80 dark:text-gray-100 px-3 py-2 rounded-full shadow-md text-lg"
        >
          ⬅️
        </button>

        <div
          className="flex-1 flex items-center justify-center gap-2"
          aria-label={`Ronda ${roundIndex + 1} de ${totalRounds}`}
        >
          {Array.from({ length: totalRounds }, (_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full transition-colors ${
                index < roundIndex
                  ? 'bg-green-500'
                  : index === roundIndex
                    ? 'bg-amber-400 scale-125'
                    : 'bg-white/80 dark:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => audioService.speak({ text: instruction, audioId })}
            aria-label="Escuchar instrucción"
            className="bg-white/80 dark:bg-slate-700/80 p-2 rounded-full shadow-sm text-lg"
          >
            🔊
          </button>
          <button
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            className="bg-white/80 dark:bg-slate-700/80 p-2 rounded-full shadow-sm text-lg"
          >
            {soundEnabled ? '🔔' : '🔇'}
          </button>
        </div>
      </div>

      {children}
    </div>
  );
};
