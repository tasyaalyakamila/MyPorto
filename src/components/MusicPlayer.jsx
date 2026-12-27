import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

// Soft warm ambient chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [130.81, 164.81, 196.0, 246.94],
];

export default function MusicPlayer({ lang }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const chordIdxRef = useRef(0);

  const playChord = (ctx, target, freqs) => {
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
      gain.connect(target);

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
    if (ctx.state === 'suspended') ctx.resume();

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

  const togglePlay = () => (playing ? stopMusic() : startMusic());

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
    <div className="fixed bottom-4 right-4 z-40">
      <div className="flex items-center gap-2 rounded-full border border-mist bg-canvas/90 px-2.5 py-1.5 backdrop-blur-md shadow-[0_10px_28px_-10px_rgba(27,22,17,0.18)]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white transition-transform hover:scale-105 active:scale-95"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 ml-0.5" />}
        </button>

        <div className="flex items-center gap-1.5 pr-1">
          {playing ? (
            <div className="flex h-3 items-end gap-0.5" aria-hidden="true">
              <span className="eq-bar h-2.5 w-0.5 rounded-full bg-accent" style={{ animationDelay: '0s' }} />
              <span className="eq-bar h-3 w-0.5 rounded-full bg-accent" style={{ animationDelay: '0.2s' }} />
              <span className="eq-bar h-2 w-0.5 rounded-full bg-accent" style={{ animationDelay: '0.4s' }} />
            </div>
          ) : (
            <Music className="h-3 w-3 text-hint" />
          )}
          <span className="text-[11px] font-medium text-ink">
            {playing ? 'Lo-Fi' : lang === 'id' ? 'Musik' : 'Music'}
          </span>
        </div>

        {playing && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="flex h-6 w-6 items-center justify-center rounded-full text-hint hover:bg-ice hover:text-ink"
          >
            {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          </button>
        )}
      </div>
    </div>
  );
}
