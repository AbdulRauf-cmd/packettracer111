import { useState, useCallback, useRef, useEffect } from 'react';

export function useSound() {
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef(null);
  const droneOscRef = useRef(null);
  const droneGainRef = useRef(null);

  const getContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  const playOscillator = useCallback((type, frequency, duration, volume = 0.1, sweep = false) => {
    if (isMuted) return;
    try {
      const ctx = getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      if (sweep) {
        osc.frequency.exponentialRampToValueAtTime(frequency * 0.5, ctx.currentTime + duration);
      }
      
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }, [isMuted, getContext]);

  // Existing sounds
  const playHop = useCallback(() => playOscillator('sine', 600 + Math.random() * 400, 0.08, 0.15), [playOscillator]);
  const playError = useCallback(() => playOscillator('sawtooth', 150, 0.3, 0.2, true), [playOscillator]);
  
  const playSuccess = useCallback(() => {
    if (isMuted) return;
    try {
      const ctx = getContext();
      const now = ctx.currentTime;
      [523, 659, 784, 1046].forEach((freq, i) => { // C5, E5, G5, C6 (Major chord arpeggio)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.1, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.4);
      });
    } catch (e) {}
  }, [isMuted, getContext]);

  // NEW SOUNDS

  // Subtle UI tick for hovering buttons/cards
  const playTick = useCallback(() => {
    playOscillator('square', 1200, 0.02, 0.02);
  }, [playOscillator]);

  // Deep sonar ping for global routing
  const playSonar = useCallback(() => {
    if (isMuted) return;
    try {
      const ctx = getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 1.5);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 1.5);
    } catch (e) {}
  }, [isMuted, getContext]);

  // Ambient Drone
  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const willBeMuted = !prev;
      try {
        const ctx = getContext();
        if (!willBeMuted) {
          if (ctx.state === 'suspended') ctx.resume();
          // Start drone
          if (!droneOscRef.current) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.value = 55; // Low A
            gain.gain.value = 0.02; // Very quiet
            osc.start();
            droneOscRef.current = osc;
            droneGainRef.current = gain;
          } else {
            droneGainRef.current.gain.setTargetAtTime(0.02, ctx.currentTime, 0.5);
          }
        } else {
          // Mute drone
          if (droneGainRef.current) {
            droneGainRef.current.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
          }
        }
      } catch (e) {}
      return willBeMuted;
    });
  }, [getContext]);

  // Cleanup drone on unmount
  useEffect(() => {
    return () => {
      if (droneOscRef.current) {
        try { droneOscRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  return { isMuted, toggleMute, playHop, playSuccess, playError, playTick, playSonar };
}
