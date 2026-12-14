import { useEffect, useState } from 'react';
import { ArrowDown, Sunrise } from 'lucide-react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
});

export function Location() {
  const [time, setTime] = useState(() => localTime.format());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format()), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="local-time">
    <Sunrise size={24} strokeWidth={1.55} aria-hidden="true" />
    Jaipur, India <span aria-hidden="true">/</span> {time} IST
  </span>;
}

// Individual silhouettes bank at different angles, with the two wings hinged at the body.
const birds = [
  [4, 48, 17, 14], [22, 32, 27, -12], [36, 62, 15, -8], [49, 21, 21, 18],
  [64, 47, 36, -17], [75, 75, 18, 8], [85, 31, 23, 12],
];

export function Flock({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 0.85], ['0%', '-94%']);
  const y = useTransform(progress, [0, 0.85], ['0%', '-84%']);
  const reduced = useReducedMotion();
  return (
    <motion.div className="flock" style={reduced ? undefined : { x, y }}>
      {birds.map(([left, top, width, tilt], index) =>
        <svg key={left} viewBox="0 0 44 26" style={{
          left: left + '%', top: top + '%', width: width / 2.4 + '%', rotate: tilt + 'deg',
          animationDelay: -index * 1.37 + 's',
        }}>
          <g style={{ animationDelay: -index * .61 + 's', animationDuration: 2.8 + index * .22 + 's' }}>
            <path d="M23 18 Q17 6 11 7 L0 3 Q7 9 11 10 Q17 11 21 20 Z"/>
            <path d="M21 18 Q25 8 32 9 L44 6 Q37 11 33 12 Q27 12 23 20 Z"/>
          </g>
          <path d="M19 21 21 17 Q22 13 24 16 L23 19 25 22 22 21 Z"/>
        </svg>
      )}
    </motion.div>
  );
}

export function ScrollSeal({ progress }: { progress: MotionValue<number> }) {
  const rotate = useTransform(progress, [0, 1], [0, 240]);
  const reduced = useReducedMotion();
  return (
    <a className="scroll-seal" href="#about" aria-label="Scroll to introduction">
      <motion.svg aria-hidden="true" viewBox="0 0 100 100" style={reduced ? undefined : { rotate }}>
        <defs><path id="seal-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs>
        <text><textPath href="#seal-circle" textLength="238">SCROLL TO EXPLORE ✦ SCROLL TO EXPLORE ✦ </textPath></text>
      </motion.svg>
      <ArrowDown size={25} strokeWidth={1.6} aria-hidden="true" />
    </a>
  );
}
