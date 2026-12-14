import { useEffect, useRef, useState } from 'react';

// A quiet pentatonic loop with slow attacks, composed in the browser after opt-in.
function soundscape() {
  const audio = new AudioContext();
  const volume = audio.createGain();
  volume.gain.value = 0.16;
  volume.connect(audio.destination);
  const melody = [220, 329.63, 493.88, 440, 293.66, 246.94, 329.63, 587.33];
  let step = 0;
  function ring(frequency: number, peak: number, duration: number) {
    const now = audio.currentTime;
    const tone = audio.createOscillator();
    const level = audio.createGain();
    tone.frequency.value = frequency;
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(peak, now + duration * 0.13);
    level.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    tone.connect(level).connect(volume);
    tone.start();
    tone.stop(now + duration);
  }
  function phrase() {
    ring(melody[step], 0.32, 7);
    if (step % 2 === 0) ring(step < 4 ? 110 : 146.83, 0.45, 12);
    step = (step + 1) % melody.length;
  }
  phrase();
  const timer = window.setInterval(phrase, 2350);
  return () => {
    window.clearInterval(timer);
    volume.gain.setTargetAtTime(0, audio.currentTime, 0.04);
    window.setTimeout(() => void audio.close(), 250);
  };
}

export function Sound() {
  const stop = useRef<(() => void) | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const silence = () => {
      if (!document.hidden) return;
      stop.current?.();
      stop.current = null;
      setOn(false);
    };
    document.addEventListener('visibilitychange', silence);
    return () => {
      document.removeEventListener('visibilitychange', silence);
      stop.current?.();
    };
  }, []);
  if (!window.AudioContext) return null;
  return (
    <button className="sound" aria-label="Ambient sound" aria-pressed={on} onClick={() => {
      if (on) stop.current?.();
      stop.current = on ? null : soundscape();
      setOn(!on);
    }}>
      <span className="equalizer" aria-hidden="true">{[6, 13, 20, 10, 16, 7].map((height, i) =>
        <i key={i} style={{ height, animationDelay: `-${i * 0.24}s` }} />)}</span>
      Sound {on ? 'on' : 'off'}
    </button>
  );
}
