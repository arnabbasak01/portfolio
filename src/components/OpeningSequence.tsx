import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Hero } from './Hero';
import { Introduction } from './Introduction';
import { Laptop } from './Laptop';
import '../styles/sequence.css';

const shortViewport = window.matchMedia('(max-height: 629px)');

// Near leaves cross the lens sooner and move farther than those by the branches.
const leaves = [
  { left: 8, delay: .08, size: 2.4, turn: 275 },
  { left: 88, delay: .16, size: 1.4, turn: -185 },
  { left: 72, delay: .1, size: 3.3, turn: 234 },
  { left: 18, delay: .22, size: 1, turn: 357 },
  { left: 38, delay: .32, size: 1.9, turn: -231 },
  { left: 93, delay: .35, size: 2.6, turn: -347 },
  { left: 54, delay: .45, size: 1.3, turn: 290 },
];

function Leaf({ leaf, progress }: { leaf: typeof leaves[number]; progress: MotionValue<number> }) {
  const { left, delay, size, turn } = leaf;
  const flight = useTransform(progress, [delay, delay + .58 - size * .07], [0, 1]);
  const y = useTransform(flight, [0, 1], ['-10svh', '112svh']);
  const x = useTransform(flight, [0, .4, .72, 1], ['0vw', '-12vw', '3vw', '-8vw']);
  const rotate = useTransform(flight, [0, 1], [turn, -turn / 2]);
  const rotateX = useTransform(flight, [0, 1], [10, turn * 1.5]);
  const opacity = useTransform(progress, [.11, .25, .64, .77], [0, .9, .86, 0]);
  const scale = useTransform(flight, [0, 1], [.5, 1.6]);
  return (
    <motion.div className="maple" style={{ left: left + '%', width: size + 'vmax', x, y, rotate, rotateX, scale, opacity }}>
      <svg viewBox="0 0 50 51">
        <path fill="#ee6227" d="M25 49 24 34 12 39 15 33 1 28 8 25 3 18 16 22 11 7 20 16 25 0 30 16 40 8 35 22 48 18 43 26 49 28 35 34 38 39 26 34 27 49Z"/>
        <path fill="#a82c12" d="m25 2 1 31 12 6-4-6 14-5-11 1 9-10-14 9 7-18-11 14Z"/>
      </svg>
    </motion.div>
  );
}

export function OpeningSequence() {
  const reduced = useReducedMotion();
  const [short, setShort] = useState(shortViewport.matches);
  const still = useMotionValue(0);
  useLayoutEffect(() => {
    // React mounts the destination after the browser's initial fragment lookup.
    if (window.location.hash === '#about' && window.scrollY === 0) {
      document.getElementById('about')?.scrollIntoView();
    }
  }, []);
  useEffect(() => {
    const resize = () => setShort(shortViewport.matches);
    shortViewport.addEventListener('change', resize);
    return () => shortViewport.removeEventListener('change', resize);
  }, []);
  if (short || reduced) return (
    <div id="home">
      <Hero progress={still} />
      <Introduction progress={still} staticLayout />
    </div>
  );
  return <CameraMove />;
}

function CameraMove() {
  const distance = useRef<HTMLDivElement>(null);
  // The spacer is exactly as tall as the sticky travel. Unlike the camera, its
  // coordinates never change with perspective, viewport height or text wrapping.
  const { scrollYProgress: progress } = useScroll({
    target: distance, offset: ['start start', 'end start'],
  });
  const veil = useTransform(progress, [.05, .29, .65, .86], [0, .72, .86, 1]);
  const visible = useTransform(progress, p => p >= .9 ? 'hidden' : 'visible');
  const branch = useTransform(progress, [.1, .38, .68, .86], [1.6, 1, 1.18, 2.5]);
  const branchOpacity = useTransform(progress, [.1, .32, .64, .8], [0, 1, 1, 0]);
  const skipOpacity = useTransform(progress, [.12, .2, .61, .69], [0, 1, 1, 0]);
  const skipVisibility = useTransform(progress, p => p > .12 && p < .69 ? 'visible' : 'hidden');

  return (
    <div id="home" className="opening">
      <div ref={distance} className="travel" aria-hidden="true" />
      {/* A stable destination for native hash links and Lenis, outside the pinned frame. */}
      <span id="about" className="arrival" />
      <div className="opening-stage">
        <motion.div className="mountain-scene" style={{ visibility: visible }}>
          <Hero progress={progress} />
          <motion.div className="dusk" style={{ opacity: veil }} />
          <motion.div aria-hidden="true" className="boughs" style={{ scale: branch, opacity: branchOpacity }}>
            <img src="/juniper-bough.webp" alt="" />
            <img src="/juniper-bough.webp" alt="" />
          </motion.div>
          <Laptop progress={progress} />
          <div className="leaves" aria-hidden="true">
            {leaves.map(leaf => <Leaf key={leaf.left} leaf={leaf} progress={progress} />)}
          </div>
          <motion.a className="skip-camera" href="#about" style={{ opacity: skipOpacity, visibility: skipVisibility }}>
            Skip intro <ArrowDown size={15} />
          </motion.a>
        </motion.div>
        <Introduction progress={progress} />
      </div>
    </div>
  );
}
