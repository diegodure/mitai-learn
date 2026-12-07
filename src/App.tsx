import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MundoSemilla } from './features/mundo/MundoSemilla';
import { useTheme } from './hooks/useTheme';
import { useGameStore } from './store/useGameStore';
import { soundService } from './services/soundService';
import { speechService } from './services/speechService';
import { audioService } from './services/audioService';
import './App.css'

function App() {
  useTheme();
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const voiceEnabled = useGameStore((state) => state.voiceEnabled);
  const voiceName = useGameStore((state) => state.voiceName);

  useEffect(() => {
    soundService.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    speechService.setEnabled(voiceEnabled);
    audioService.setEnabled(voiceEnabled);
  }, [voiceEnabled]);

  useEffect(() => {
    audioService.setVoice(voiceName);
  }, [voiceName]);

  useEffect(() => {
    const unlock = () => {
      soundService.unlock();
      speechService.warmUp();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MundoSemilla />} />
        {/* Aquí irían las rutas del panel de padres, login, etc. */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
