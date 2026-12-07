import { useDroppable } from '@dnd-kit/core';
import { type ReactNode } from 'react';

interface ContenedorProps {
  id: string;
  children: ReactNode;
  isOver: boolean;
  color?: 'red' | 'green' | 'gray' | 'blue' | 'brown' | 'yellow';
  size?: 'small' | 'medium' | 'large';
  shape?: 'circle' | 'ground';
  label?: string;
  onClick?: () => void;
}

export const Contenedor = ({
  id,
  children,
  isOver,
  color = 'gray',
  size = 'medium',
  shape = 'circle',
  label,
  onClick,
}: ContenedorProps) => {
  const { setNodeRef } = useDroppable({ id });

  const colorMap = {
    red: { bg: 'bg-red-100', border: 'border-red-300' },
    green: { bg: 'bg-green-100', border: 'border-green-300' },
    blue: { bg: 'bg-blue-100', border: 'border-blue-300' },
    brown: { bg: 'bg-amber-100', border: 'border-amber-300' },
    yellow: { bg: 'bg-yellow-100', border: 'border-yellow-300' },
    gray: { bg: 'bg-gray-100', border: 'border-gray-300' },
  };

  const sizeMap = {
    small: 'w-32 h-32',
    medium: 'w-48 h-48',
    large: 'w-64 h-64',
  };

  const theme = colorMap[color] ?? colorMap.gray;
  const sizeClass = sizeMap[size] ?? sizeMap.medium;

  if (shape === 'ground') {
    return (
      <div
        ref={setNodeRef}
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={onClick}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onClick?.();
          }
        }}
        className={`
          w-64 h-32 rounded-2xl border-b-8 border-green-600 flex items-end justify-center pb-2
          transition-all bg-green-300 dark:bg-green-800 relative overflow-hidden cursor-pointer
          ${isOver ? 'scale-105 shadow-lg border-green-700 ring-4 ring-green-300' : ''}
        `}
      >
        <div className="absolute bottom-0 w-full h-8 bg-green-400 opacity-50" />
        <div className="flex flex-wrap gap-1 justify-center items-center z-10">
          {children}
        </div>
        <span className="absolute bottom-1 text-3xl text-green-700" aria-hidden="true">
          🌱🌱🌱
        </span>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick?.();
        }
      }}
      className={`
        ${sizeClass} rounded-full border-4 border-dashed flex items-center justify-center
        transition-all cursor-pointer
        ${isOver ? 'scale-105 shadow-lg ring-4 ring-amber-300' : ''}
        ${theme.bg} ${theme.border}
      `}
    >
      <div className="flex flex-wrap gap-1 justify-center items-center p-2">
        {children}
      </div>
    </div>
  );
};
