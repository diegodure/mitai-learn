import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type VoiceName = 'tania' | 'mario';

interface GameState {
  // Datos del niño
  stars: number;
  avatar: string;
  unlockedItems: string[];
  
  // Configuración de salud y padre
  maxScreenTime: number; // en minutos
  currentScreenTime: number;
  isDyslexicFont: boolean;
  isDarkMode: boolean;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  voiceName: VoiceName;
  
  // Acciones
  addStars: (amount: number) => void;
  spendStars: (amount: number) => void;
  unlockItem: (item: string) => void;
  setAvatar: (avatar: string) => void;
  setMaxScreenTime: (minutes: number) => void;
  incrementScreenTime: () => void;
  resetScreenTime: () => void;
  toggleDyslexicFont: () => void;
  toggleDarkMode: () => void;
  toggleSound: () => void;
  toggleVoice: () => void;
  setVoiceName: (voice: VoiceName) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      stars: 0,
      avatar: 'semilla',
      unlockedItems: ['semilla'],
      maxScreenTime: 20,
      currentScreenTime: 0,
      isDyslexicFont: false,
      isDarkMode: false,
      soundEnabled: true,
      voiceEnabled: true,
      voiceName: 'tania',

      addStars: (amount) => set((state) => ({ stars: state.stars + amount })),
      spendStars: (amount) => set((state) => ({ 
        stars: Math.max(0, state.stars - amount) 
      })),
      unlockItem: (item) => set((state) => ({ 
        unlockedItems: [...state.unlockedItems, item] 
      })),
      setAvatar: (avatar) => set({ avatar }),
      setMaxScreenTime: (minutes) => set({ maxScreenTime: minutes }),
      incrementScreenTime: () => set((state) => ({ 
        currentScreenTime: state.currentScreenTime + 1 
      })),
      resetScreenTime: () => set({ currentScreenTime: 0 }),
      toggleDyslexicFont: () => set((state) => ({ 
        isDyslexicFont: !state.isDyslexicFont 
      })),
      toggleDarkMode: () => set((state) => ({ 
        isDarkMode: !state.isDarkMode 
      })),
      toggleSound: () => set((state) => ({ 
        soundEnabled: !state.soundEnabled 
      })),
      toggleVoice: () => set((state) => ({ 
        voiceEnabled: !state.voiceEnabled 
      })),
      setVoiceName: (voice) => set({ voiceName: voice }),
    }),
    {
      name: 'mitai-storage', // Nombre de la clave en localStorage
    }
  )
);