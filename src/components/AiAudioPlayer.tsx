import React, { useState, useEffect } from 'react';
import { speakText } from '../lib/audio';

interface AiAudioPlayerProps {
  textToRead: string;
  title?: string;
  speakerName?: string;
}

export const AiAudioPlayer: React.FC<AiAudioPlayerProps> = ({
  textToRead,
  title = "Écoute la prononciation par l'IA",
  speakerName = "Bout de Ficelle AI Voice"
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState<number>(1);
  const [hasSpeechSupport, setHasSpeechSupport] = useState<boolean>(true);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setHasSpeechSupport(false);
    }
  }, []);

  const handlePlayPause = () => {
    if (!('speechSynthesis' in window)) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    speakText(textToRead, {
      rate: rate,
      pitch: 1.1,
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  return (
    <div className="bg-gradient-to-r from-[#00666e] to-[#004f55] text-white rounded-2xl p-4 shadow-md border border-[#278087] space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-white text-xl">
              record_voice_over
            </span>
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-white leading-tight">
              {title}
            </h4>
            <span className="text-[11px] text-teal-100/80 font-label">
              {speakerName} • Prononciation interactive
            </span>
          </div>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg text-xs">
          {[0.8, 1, 1.2].map((s) => (
            <button
              key={s}
              onClick={() => {
                setRate(s);
                if (isPlaying) {
                  handleStop();
                }
              }}
              className={`px-2 py-0.5 rounded font-bold transition-colors ${
                rate === s ? 'bg-white text-[#00666e]' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Audio Control Bar */}
      <div className="flex items-center gap-3 bg-black/20 p-2.5 rounded-xl border border-white/10">
        <button
          onClick={handlePlayPause}
          className="w-11 h-11 rounded-full bg-white text-[#00666e] flex items-center justify-center shadow-md hover:bg-teal-50 active:scale-95 transition-all shrink-0"
          title={isPlaying ? "Mettre en pause" : "Écouter l'enregistrement"}
        >
          <span className="material-symbols-outlined text-2xl ms-fill">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>

        {isPlaying && (
          <button
            onClick={handleStop}
            className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-all shrink-0"
            title="Arrêter"
          >
            <span className="material-symbols-outlined text-sm">stop</span>
          </button>
        )}

        {/* Audio Wave Visualizer Animation */}
        <div className="flex-1 flex items-center gap-1 h-6 px-2 overflow-hidden">
          {Array.from({ length: 18 }).map((_, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-full bg-teal-200 transition-all duration-300 ${
                isPlaying
                  ? 'animate-pulse bg-white'
                  : 'bg-white/40 h-2'
              }`}
              style={
                isPlaying
                  ? {
                      height: `${Math.max(20, Math.sin(idx + Date.now()) * 100)}%`,
                      animationDelay: `${(idx % 5) * 120}ms`
                    }
                  : {}
              }
            />
          ))}
        </div>

        <span className="text-xs font-mono text-teal-100 shrink-0 font-bold">
          {isPlaying ? 'Écoute...' : 'Prêt'}
        </span>
      </div>

      {/* Script Preview */}
      <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-xs text-teal-50 font-body leading-relaxed max-h-28 overflow-y-auto">
        <p className="italic">« {textToRead} »</p>
      </div>

      {!hasSpeechSupport && (
        <p className="text-[11px] text-amber-200 bg-amber-900/40 p-2 rounded-lg">
          Note : La synthèse vocale dépend de votre navigateur. Le texte s'affiche en mode lecture.
        </p>
      )}
    </div>
  );
};
