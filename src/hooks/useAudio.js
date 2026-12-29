import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/memories.js';

// Gentle "Auld Lang Syne" & winter music-box melody in F major (Hz)
const MUSIC_BOX_NOTES = [
  { f: 261.63, d: 0.75 }, // C4
  { f: 349.23, d: 1.1 },  // F4
  { f: 349.23, d: 0.4 },  // F4
  { f: 349.23, d: 0.75 }, // F4
  { f: 440.0, d: 0.75 },  // A4
  { f: 392.0, d: 1.1 },   // G4
  { f: 349.23, d: 0.4 },  // F4
  { f: 392.0, d: 0.75 },  // G4
  { f: 440.0, d: 0.75 },  // A4
  { f: 349.23, d: 1.1 },  // F4
  { f: 349.23, d: 0.4 },  // F4
  { f: 440.0, d: 0.75 },  // A4
  { f: 523.25, d: 0.75 }, // C5
  { f: 587.33, d: 1.9 },  // D5
  { f: 587.33, d: 0.75 }, // D5
  { f: 523.25, d: 1.1 },  // C5
  { f: 440.0, d: 0.4 },   // A4
  { f: 440.0, d: 0.75 },  // A4
  { f: 349.23, d: 0.75 }, // F4
  { f: 392.0, d: 1.1 },   // G4
  { f: 349.23, d: 0.4 },  // F4
  { f: 392.0, d: 0.75 },  // G4
  { f: 440.0, d: 0.75 },  // A4
  { f: 349.23, d: 1.1 },  // F4
  { f: 293.66, d: 0.4 },  // D4
  { f: 293.66, d: 0.75 }, // D4
  { f: 261.63, d: 0.75 }, // C4
  { f: 349.23, d: 2.0 },  // F4
];

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.45);
  const [usingLocalFile, setUsingLocalFile] = useState(SITE_CONFIG.hasLocalMusic);

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const stepTimerRef = useRef(null);
  const noteIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const volumeRef = useRef(volume);

  volumeRef.current = volume;
  isPlayingRef.current = isPlaying;

  const stopSynth = useCallback(() => {
    if (stepTimerRef.current) {
      window.clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend().catch(() => {});
    }
  }, []);

  const scheduleNextNote = useCallback(() => {
    if (!isPlayingRef.current || !ctxRef.current || !masterGainRef.current) return;

    const ctx = ctxRef.current;
    const note = MUSIC_BOX_NOTES[noteIndexRef.current % MUSIC_BOX_NOTES.length];
    noteIndexRef.current += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const env = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.f, now);

    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(note.f * 2, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.24, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0008, now + note.d * 1.45);

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0005, now + note.d * 0.85);

    osc.connect(env);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(env);
    env.connect(masterGainRef.current);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + note.d * 1.55);
    shimmer.stop(now + note.d * 1.1);

    stepTimerRef.current = window.setTimeout(scheduleNextNote, note.d * 880);
  }, []);

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = volumeRef.current * 0.7;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }

    if (masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        volumeRef.current * 0.7,
        ctxRef.current.currentTime,
        0.08
      );
    }

    isPlayingRef.current = true;
    setIsPlaying(true);
    if (stepTimerRef.current) window.clearTimeout(stepTimerRef.current);
    scheduleNextNote();
    return true;
  }, [scheduleNextNote]);

  const startPlay = useCallback(async () => {
    if (usingLocalFile) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(SITE_CONFIG.musicPath);
          audio.loop = true;
          audio.volume = volumeRef.current;
          audioRef.current = audio;
        }
        audioRef.current.volume = volumeRef.current;
        await audioRef.current.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
        return;
      } catch {
        setUsingLocalFile(false);
      }
    }

    await startSynth();
  }, [usingLocalFile, startSynth]);

  const pausePlay = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pausePlay();
    } else {
      startPlay();
    }
  }, [pausePlay, startPlay]);

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.max(0, Math.min(1, Number(nextVolume)));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        clamped * 0.7,
        ctxRef.current.currentTime,
        0.05
      );
    }
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (stepTimerRef.current) {
        window.clearTimeout(stepTimerRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    volume,
    startPlay,
    pausePlay,
    togglePlay,
    setVolume,
    audioSourceLabel: usingLocalFile ? 'Custom Soundtrack' : 'Winter Music Box',
  };
}
