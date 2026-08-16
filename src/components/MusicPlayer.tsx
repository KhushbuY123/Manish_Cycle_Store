import React, { useState, useRef, useEffect } from 'react';
import { CassetteTape, MusicNote } from './Illustrations';
import musicSrc from '../assets/1.mp3';

/* ------------------------------------------------------------------
   RETRO MUSIC
   Plays the store's retro theme track from the assets folder.
   Wired into the Navbar (compact) and Footer (full) players.
------------------------------------------------------------------- */

/* ------------------------------------------------------------------
   The engine: an HTMLAudioElement that loops the theme track
------------------------------------------------------------------- */
function useRetroMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getAudio = (): HTMLAudioElement | null => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(musicSrc);
    audio.loop = true;
    audio.volume = 0.6;
    audio.preload = 'auto';
    audio.style.display = 'none';
    document.body.appendChild(audio);
    audioRef.current = audio;
    return audio;
  };

  const start = () => {
    const audio = getAudio();
    if (!audio) return;
    audio.muted = false; // a fresh start should always want sound
    audio.play().catch(() => {
      // Unmuted autoplay is blocked — start muted instead so music still plays,
      // then the first user gesture (see useMusicController) brings the sound in.
      audio.muted = true;
      audio.play().catch(() => {
        // Even muted autoplay was blocked — the first user gesture will start it
      });
    });
  };

  /** Bring in sound if we fell back to muted autoplay. Called on the first user gesture. */
  const unmute = () => {
    const audio = audioRef.current;
    if (!audio || !audio.muted) return;
    audio.muted = false;
    if (audio.paused) {
      audio.play().catch(() => {
        audio.muted = true;
      });
    }
  };

  const stop = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
  };

  const isSuspended = () => {
    const audio = audioRef.current;
    return audio ? audio.paused : true;
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current?.remove();
      audioRef.current = null;
    };
  }, []);

  return { getAudio, start, stop, unmute, isSuspended };
}

/* ------------------------------------------------------------------ */

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  variant?: 'full' | 'compact';
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle, variant = 'full' }) => {
  if (variant === 'compact') {
    return (
      <button
        onClick={onToggle}
        className={`flex items-center gap-2 px-3 py-2 border-2 border-ink rounded-md transition-all hover:scale-105 ${
          isPlaying ? 'bg-deep-red text-cream' : 'bg-cream text-ink'
        }`}
        style={{ boxShadow: '2px 2px 0 #1a1a1a' }}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" />
            <rect x="14" y="5" width="4" height="14" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
        {isPlaying && (
          <span className="hidden sm:flex items-end gap-0.5 h-3.5">
            <span className="w-0.5 bg-cream animate-pulse" style={{ height: '55%' }} />
            <span className="w-0.5 bg-cream animate-pulse" style={{ height: '100%', animationDelay: '0.2s' }} />
            <span className="w-0.5 bg-cream animate-pulse" style={{ height: '40%', animationDelay: '0.4s' }} />
          </span>
        )}
        <span className="font-display text-xs hidden sm:inline">
          {isPlaying ? 'Safar' : 'Music'}
        </span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`group flex items-center gap-3 px-4 py-2 rounded-md transition-all hover:scale-105 ${
          isPlaying ? 'bg-deep-red text-cream' : 'bg-mustard text-ink'
        }`}
        style={{ border: '3px solid #1a1a1a', boxShadow: '4px 4px 0 #1a1a1a' }}
      >
        {isPlaying ? (
          <>
            <CassetteTape className="w-12 h-8" spinning={true} />
            <div className="flex flex-col items-start">
              <span className="font-display text-xs leading-none">NOW PLAYING</span>
              <span className="font-hand text-xs leading-none">♪ Retro Safar Theme</span>
            </div>
            <div className="flex items-end gap-0.5 h-5">
              <div className="w-1 bg-cream animate-pulse" style={{ height: '60%' }}></div>
              <div className="w-1 bg-cream animate-pulse" style={{ height: '90%', animationDelay: '0.2s' }}></div>
              <div className="w-1 bg-cream animate-pulse" style={{ height: '40%', animationDelay: '0.4s' }}></div>
              <div className="w-1 bg-cream animate-pulse" style={{ height: '80%', animationDelay: '0.1s' }}></div>
            </div>
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            <div className="flex flex-col items-start">
              <span className="font-display text-xs leading-none">PLAY MUSIC</span>
              <span className="font-hand text-xs leading-none">♪ Retro Safar Theme</span>
            </div>
          </>
        )}
      </button>
    </div>
  );
};

export const useMusicController = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const music = useRetroMusic();
  const startedRef = useRef(false);
  const userToggledRef = useRef(false);

  // Keep the UI honest — reflect the real state of the audio element
  useEffect(() => {
    const audio = music.getAudio();
    if (!audio) return;
    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    return () => {
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Music plays by default: attempt autoplay on load and retry a few times.
  // Where unmuted autoplay is blocked we start muted and bring the sound in
  // on the first real user gesture (pointer/touch/key).
  useEffect(() => {
    const kick = () => {
      if (startedRef.current || userToggledRef.current) return;
      music.start();
      if (!music.isSuspended()) {
        startedRef.current = true;
      }
    };

    kick(); // try right away
    const timers = [600, 2000, 5000].map((delay) => setTimeout(kick, delay));

    const onGesture = () => {
      if (userToggledRef.current) return;
      music.unmute(); // bring in sound if we're in the muted autoplay fallback
      kick();
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') kick();
    };

    window.addEventListener('pointerdown', onGesture);
    window.addEventListener('keydown', onGesture);
    window.addEventListener('touchstart', onGesture);
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
      window.removeEventListener('touchstart', onGesture);
      document.removeEventListener('visibilitychange', onVisible);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    userToggledRef.current = true;
    // Base the decision on the audio element's real state, not the React state
    // (which can lag right after a gesture-triggered autoplay).
    if (music.isSuspended()) {
      startedRef.current = true;
      music.start();
    } else {
      music.stop();
    }
  };

  return { isPlaying, toggle };
};

export const FloatingMusicNotes: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <MusicNote className="absolute top-0 right-4 w-4 h-4 text-cream float-note opacity-80" />
    <MusicNote className="absolute top-0 right-12 w-3 h-3 text-mustard float-note-2 opacity-70" />
    <MusicNote className="absolute top-0 right-20 w-5 h-5 text-cream float-note-3 opacity-90" />
  </div>
);
