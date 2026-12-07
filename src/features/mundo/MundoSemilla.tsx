import { useState } from 'react';
import { BotonGigante } from '../../components/ui/BotonGigante';
import { useGameStore, type VoiceName } from '../../store/useGameStore';
import { useScreenTime } from '../../hooks/useScreenTime';
import { motion, AnimatePresence } from 'framer-motion';
import { GameEngine } from '../game/GameEngine';
import { CuentosMenu } from '../cuentos/CuentosMenu';
import { audioService } from '../../services/audioService';
import { levels } from '../../data/levels';

export const MundoSemilla = () => {
  const { 
    stars, 
    avatar, 
    isDarkMode, 
    isDyslexicFont, 
    soundEnabled,
    voiceEnabled,
    voiceName,
    toggleDarkMode, 
    toggleDyslexicFont,
    toggleSound,
    toggleVoice,
    setVoiceName
  } = useGameStore();
  const { showPauseModal, handleResume } = useScreenTime();

  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  if (selectedGame === 'cuentos') {
    return <CuentosMenu onBack={() => setSelectedGame(null)} />;
  }

  if (selectedGame) {
    const config = levels.find(l => l.id === selectedGame);
    if (config) {
      return <GameEngine config={config} onBack={() => setSelectedGame(null)} />;
    }
  }

  const chooseVoice = (value: VoiceName) => {
    setVoiceName(value);
    audioService.setVoice(value);
    audioService.speak({
      text: 'Hola. Soy tu voz amiga. Vamos a jugar y aprender juntos.',
      audioId: 'voz.prueba',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-100 dark:from-slate-900 dark:to-slate-800 p-6 flex flex-col items-center">
      
      {/* Barra superior: Estrellas y Avatar */}
      <div className="w-full max-w-md flex justify-between items-center mb-8 bg-white/50 dark:bg-slate-800/70 p-4 rounded-full shadow-sm">
        <div className="flex items-center gap-2 text-2xl font-bold text-yellow-600 dark:text-yellow-300">
          <span>⭐</span> {stars}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-4xl">
            {avatar === 'semilla' ? '🌱' : '🐣'}
          </div>
          <button
            onClick={() => setShowSettings(true)}
            aria-label="Configuración para adultos"
            className="bg-white/70 dark:bg-slate-700 p-2 rounded-full text-xl shadow-sm"
          >
            ⚙️
          </button>
        </div>
      </div>

      <h1 className="text-4xl font-extrabold text-green-800 dark:text-green-200 mb-10 text-center">
        Mundo Semilla 🌿
      </h1>

      <div className="grid grid-cols-2 gap-6 w-full max-w-md">
        <BotonGigante onClick={() => setSelectedGame('contar-manzanas')} color="bg-red-400" icon="🍎">
          Contar
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('clasificar-colores')} color="bg-blue-400" icon="🎨">
          Colores
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('clasificar-tamanos')} color="bg-green-400" icon="📏">
          Tamaños
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('seleccionar-animal')} color="bg-purple-400" icon="🦁">
          Animales
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('sacar-podridas')} color="bg-amber-500" icon="🍂">
          Podridas
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('del-arbol-al-suelo')} color="bg-teal-400" icon="🌳">
          Del Árbol
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('cuentos')} color="bg-indigo-400" icon="📖">
          Cuentos
        </BotonGigante>
        <BotonGigante onClick={() => setSelectedGame('rompecabezas')} color="bg-pink-400" icon="🧩">
          Armar
        </BotonGigante>
      </div>

      {/* Modal de Pausa Activa (Salud y Bienestar) */}
      <AnimatePresence>
        {showPauseModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="text-6xl mb-4">🧘‍♂️</div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                ¡Hora de un descanso!
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                Mira lejos por la ventana y estírate por 5 minutos para cuidar tus ojitos.
              </p>
              <button
                onClick={handleResume}
                className="bg-green-500 text-white font-bold py-3 px-6 rounded-full text-xl w-full hover:bg-green-600 transition-colors"
              >
                ¡Ya me estiré!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Configuración para adultos */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  Para adultos
                </h2>
                <button
                  onClick={() => setShowSettings(false)}
                  aria-label="Cerrar configuración"
                  className="bg-gray-100 dark:bg-slate-700 rounded-full p-2 text-lg"
                >
                  ✖️
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  onClick={toggleDarkMode}
                  aria-pressed={isDarkMode}
                  className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 rounded-2xl p-4 text-gray-800 dark:text-gray-100"
                >
                  <span className="text-2xl">🌙</span>
                  <span className="flex-1 text-left font-semibold">Modo nocturno</span>
                  <span className="font-bold text-green-600 dark:text-green-300">
                    {isDarkMode ? 'Sí' : 'No'}
                  </span>
                </button>

                <button
                  onClick={toggleDyslexicFont}
                  aria-pressed={isDyslexicFont}
                  className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 rounded-2xl p-4 text-gray-800 dark:text-gray-100"
                >
                  <span className="text-2xl">🔤</span>
                  <span className="flex-1 text-left font-semibold">Fuente para dislexia</span>
                  <span className="font-bold text-green-600 dark:text-green-300">
                    {isDyslexicFont ? 'Sí' : 'No'}
                  </span>
                </button>

                <button
                  onClick={toggleSound}
                  aria-pressed={soundEnabled}
                  className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 rounded-2xl p-4 text-gray-800 dark:text-gray-100"
                >
                  <span className="text-2xl">🔔</span>
                  <span className="flex-1 text-left font-semibold">Sonidos</span>
                  <span className="font-bold text-green-600 dark:text-green-300">
                    {soundEnabled ? 'Sí' : 'No'}
                  </span>
                </button>

                <button
                  onClick={toggleVoice}
                  aria-pressed={voiceEnabled}
                  className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 rounded-2xl p-4 text-gray-800 dark:text-gray-100"
                >
                  <span className="text-2xl">🗣️</span>
                  <span className="flex-1 text-left font-semibold">Voz</span>
                  <span className="font-bold text-green-600 dark:text-green-300">
                    {voiceEnabled ? 'Sí' : 'No'}
                  </span>
                </button>

                <div className="bg-gray-100 dark:bg-slate-700 rounded-2xl p-4 text-gray-800 dark:text-gray-100">
                  <p className="font-semibold mb-3">Voz del cuentacuentos</p>
                  <div className="flex gap-2">
                    {([
                      { id: 'tania', label: 'Tania (mujer)' },
                      { id: 'mario', label: 'Mario (hombre)' },
                    ] as { id: VoiceName; label: string }[]).map((option) => (
                      <button
                        key={option.id}
                        onClick={() => chooseVoice(option.id)}
                        aria-pressed={voiceName === option.id}
                        className={`flex-1 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                          voiceName === option.id
                            ? 'bg-green-500 text-white shadow'
                            : 'bg-white dark:bg-slate-600 text-gray-700 dark:text-gray-100'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() =>
                      audioService.speak({
                        text: 'Hola. Soy tu voz amiga. Vamos a jugar y aprender juntos.',
                        audioId: 'voz.prueba',
                      })
                    }
                    className="mt-3 w-full rounded-xl bg-white dark:bg-slate-600 px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-100"
                  >
                    🔊 Escuchar esta voz
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
                El límite de tiempo y las metas se configuran aquí próximamente.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
