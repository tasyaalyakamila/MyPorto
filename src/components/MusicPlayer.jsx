import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

// Gentle warm Rhodes-style lo-fi chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

export default function MusicPlayer({ lang }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const chordIdxRef = useRef(0);

  const playChord = (ctx, masterGain, freqs) => {
    const now = ctx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.35 + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now + i * 0.04);
      osc.stop(now + 3.5);
    });
  };

  const startMusic = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 950;

      const masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.75;

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      ctxRef.current._filter = filter;
    }

    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    playChord(ctx, ctx._filter, CHORDS[chordIdxRef.current]);
    timerRef.current = setInterval(() => {
      chordIdxRef.current = (chordIdxRef.current + 1) % CHORDS.length;
      playChord(ctx, ctx._filter, CHORDS[chordIdxRef.current]);
    }, 3200);

    setPlaying(true);
  };

  const stopMusic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  };

  const togglePlay = () => {
    if (playing) stopMusic();
    else startMusic();
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        next ? 0 : 0.75,
        ctxRef.current.currentTime,
        0.08
      );
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      <div className="flex items-center gap-2.5 rounded-full border border-mist bg-ivory/90 px-3.5 py-2 backdrop-blur-md soft-tabbar-shadow">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause ambient music' : 'Play ambient music'}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-roseAccent text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>

        <div className="flex items-center gap-2 pr-1">
          {playing ? (
            <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              <span className="eq-bar h-3 w-0.5 rounded-full bg-roseAccent" style={{ animationDelay: '0s' }} />
              <span className="eq-bar h-3.5 w-0.5 rounded-full bg-roseAccent" style={{ animationDelay: '0.2s' }} />
              <span className="eq-bar h-2.5 w-0.5 rounded-full bg-roseAccent" style={{ animationDelay: '0.4s' }} />
            </div>
          ) : (
            <Music className="h-3.5 w-3.5 text-inkMuted" />
          )}

          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-espresso">
              {playing
                ? 'Warm Lo-Fi'
                : lang === 'id'
                ? 'Putar Musik'
                : 'Play Music'}
            </p>
            <p className="text-[9px] text-inkMuted">
              {playing ? 'Ambient · Chords' : 'Click to listen'}
            </p>
          </div>
        </div>

        {playing && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-mist bg-white text-inkMuted transition-colors hover:text-espresso"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}
