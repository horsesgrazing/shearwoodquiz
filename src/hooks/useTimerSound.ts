import { useCallback, useRef } from 'react';

export const useTimerSound = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playTick = useCallback((urgent: boolean = false) => {
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = urgent ? 880 : 440; // Higher pitch when urgent
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.log('Audio not supported');
    }
  }, [getAudioContext]);

  const playTimeUp = useCallback(() => {
    try {
      const ctx = getAudioContext();
      
      // Play a descending tone sequence
      [600, 500, 400].forEach((freq, i) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = freq;
        oscillator.type = 'square';

        const startTime = ctx.currentTime + i * 0.15;
        gainNode.gain.setValueAtTime(0.2, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.15);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.15);
      });
    } catch (e) {
      console.log('Audio not supported');
    }
  }, [getAudioContext]);

  const playCorrect = useCallback(() => {
    try {
      const ctx = getAudioContext();
      
      // Play ascending happy tones
      [523, 659, 784].forEach((freq, i) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = freq;
        oscillator.type = 'sine';

        const startTime = ctx.currentTime + i * 0.1;
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.2);
      });
    } catch (e) {
      console.log('Audio not supported');
    }
  }, [getAudioContext]);

  const playIncorrect = useCallback(() => {
    try {
      const ctx = getAudioContext();
      
      // Play a buzzer sound
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = 150;
      oscillator.type = 'sawtooth';

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.3);
    } catch (e) {
    console.log('Audio not supported');
    }
  }, [getAudioContext]);

  const playVictory = useCallback(() => {
    try {
      const ctx = getAudioContext();
      
      // Play a triumphant fanfare
      const notes = [
        { freq: 523, time: 0 },      // C5
        { freq: 659, time: 0.15 },   // E5
        { freq: 784, time: 0.3 },    // G5
        { freq: 1047, time: 0.45 },  // C6
        { freq: 784, time: 0.6 },    // G5
        { freq: 1047, time: 0.75 },  // C6 (hold)
      ];

      notes.forEach(({ freq, time }) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = freq;
        oscillator.type = 'triangle';

        const startTime = ctx.currentTime + time;
        const duration = time === 0.75 ? 0.4 : 0.15;
        gainNode.gain.setValueAtTime(0.35, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      });
    } catch (e) {
      console.log('Audio not supported');
    }
  }, [getAudioContext]);

  return { playTick, playTimeUp, playCorrect, playIncorrect, playVictory };
};
