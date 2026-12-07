import { motion, useReducedMotion } from 'framer-motion';

export type MascotaMood = 'idle' | 'happy' | 'encourage';

const variants = {
  idle: { y: [0, -4, 0] },
  happy: { scale: [1, 1.15, 1], rotate: [0, -6, 6, 0] },
  encourage: { rotate: [0, -6, 6, 0] },
};

interface MascotaProps {
  mood?: MascotaMood;
}

export const Mascota = ({ mood = 'idle' }: MascotaProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={reduceMotion ? undefined : variants[mood]}
      transition={{
        duration: mood === 'happy' ? 0.6 : 1.6,
        repeat: mood === 'idle' ? Infinity : 0,
        repeatType: 'loop',
      }}
      className="text-5xl select-none"
      aria-hidden="true"
    >
      {mood === 'happy' ? '🦝✨' : '🦝'}
    </motion.div>
  );
};
