import { useDraggable } from '@dnd-kit/core';
import { type KeyboardEvent } from 'react';

interface ArrastrableProps {
  id: string;
  emoji: string;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  isRotten?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
}

export const Arrastrable = ({
  id,
  emoji,
  disabled,
  size = 'medium',
  isRotten = false,
  selected = false,
  onSelect,
}: ArrastrableProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id, disabled });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const sizeClass = {
    small: 'text-4xl',
    medium: 'text-6xl',
    large: 'text-8xl',
  }[size];

  const handleSelect = () => {
    if (!disabled) onSelect?.(id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect();
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={emoji}
      aria-pressed={selected}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
      className={`
        ${sizeClass} cursor-grab active:cursor-grabbing select-none rounded-2xl p-1
        transition-transform
        ${disabled ? 'opacity-30 pointer-events-none' : ''}
        ${isDragging ? 'z-50 relative' : 'relative'}
        ${isRotten ? 'grayscale opacity-60 brightness-75' : ''}
        ${selected ? 'ring-4 ring-amber-400 scale-110 bg-amber-50/70 dark:bg-amber-900/30' : ''}
      `}
    >
      {emoji}
    </div>
  );
};
