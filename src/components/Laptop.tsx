import { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';

const rows = [
  'esc ☼ ☀ ▣ ◫ ◉ ☾ ◀ Ⅱ ▶ ◌ − + ●',
  '~ 1 2 3 4 5 6 7 8 9 0 - = delete',
  'tab Q W E R T Y U I O P [ ] |',
  "caps A S D F G H J K L ; ' return",
  'shift Z X C V B N M , . / shift',
  'fn ctrl ⌥ ⌘ space ⌘ ⌥ ◀ ▲ ▼ ▶',
];

function Deck({ shadow }: { shadow: MotionValue<number> }) {
  return (
    <div className="deck">
      <div className="palm-rest">
        <div className="keys">
          {rows.map(row => <div key={row}>
            {row.split(' ').map((key, i) =>
              <span key={i} style={{ flexGrow: key === 'space' ? 6 : key.length > 1 ? 1.7 : 1 }}>
                {key === 'space' ? '' : key}
              </span>
            )}
          </div>)}
        </div>
        <div className="touchpad" />
        <motion.div className="lid-shadow" style={{ opacity: shadow }} />
      </div>
      <div className="front-edge" />
      <div className="side-edge left-edge" />
      <div className="side-edge right-edge" />
    </div>
  );
}

export function Laptop({ progress }: { progress: MotionValue<number> }) {
  const camera = useRef<HTMLDivElement>(null);
  const computer = useRef<HTMLDivElement>(null);
  const fill = useMotionValue(2);

  useLayoutEffect(() => {
    // The visible screen must cover BOTH viewport axes before the cut, even on phones.
    const frame = camera.current!;
    const body = computer.current!;
    const resize = () => fill.set(1.12 * Math.max(
      frame.clientWidth / body.offsetWidth, frame.clientHeight / body.offsetHeight,
    ));
    const observer = new ResizeObserver(resize);
    observer.observe(frame);
    observer.observe(body);
    resize();
    return () => observer.disconnect();
  }, [fill]);

  const opacity = useTransform(progress, [.095, .22, .875, .9], [0, 1, 1, 0]);
  const visibility = useTransform(progress, p => p <= .095 || p >= .9 ? 'hidden' : 'visible');
  // Both planes meet at the same hinge. The deck points toward the viewer (+Z),
  // while the lid moves from parallel to the deck to slightly past vertical.
  const hinge = useTransform(progress, [.29, .36, .48, .59, .72], [-89, -74, -16, 12, 0]);
  const pitch = useTransform(progress, [.12, .31, .48, .59, .72], [-68, -50, -27, -20, 0]);
  const yaw = useTransform(progress, [.12, .33, .52, .64, .72], [-47, -28, 13, 7, 0]);
  const roll = useTransform(progress, [.12, .34, .55, .72], [-13, -6, 3, 0]);
  // Correct for the deck's apparent sideways drift as the hinge turns.
  const x = useTransform(progress, [.09, .31, .41, .54, .62, .72],
    ['24%', '16%', '6%', '-6%', '-4%', '0%']);
  const y = useTransform(progress, [.09, .18, .23, .28, .32, .41, .5, .59, .67, .72],
    ['160%', '6%', '-56%', '-80%', '-87%', '-70%', '-39%', '-27%', '-13%', '0%']);
  // Dolly around the center of the screen only once the hinge is nearly upright.
  const approach = useTransform(progress, [.61, .68, .74, .8, .88], [0, .08, .44, 1, 1.15]);
  const scale = useTransform(() => 1 + (fill.get() - 1) * approach.get());
  const size = useTransform(progress, [.09, .28, .47, .62], [.5, .82, .86, 1]);
  const screen = useTransform(progress, [.42, .51], [0, 1]);
  const shadow = useTransform(progress, [.32, .5], [.92, 0]);
  const reflection = useTransform(progress, [.38, .64], ['-115%', '125%']);
  const heading = useTransform(progress, [.46, .54, .62, .69], [0, 1, 1, 0]);
  const glow = useTransform(progress, [.14, .32, .65, .78], [0, .85, 1, 0]);

  return (
    <motion.div className="camera" ref={camera} aria-hidden="true" style={{ visibility, opacity }}>
      <motion.div className="haze" style={{ opacity: glow }} />
      <motion.div className="dolly" ref={computer} style={{ scale }}>
        <motion.div className="computer" style={{ x, y, rotateX: pitch, rotateY: yaw, rotateZ: roll, scale: size }}>
          <Deck shadow={shadow} />
          <motion.div className="lid" style={{ rotateX: hinge }}>
            <div className="lid-back"><img src="/mark.svg" alt="" /></div>
            <div className="lid-front">
              <div className="display">
                <motion.img src="/ink-ridge.webp" alt="" style={{ opacity: screen }} />
                <motion.div className="display-title" style={{ opacity: heading }}>
                  <span>About <em>me</em></span>
                  <img src="/mark.svg" alt="" />
                </motion.div>
                <motion.div className="reflection" style={{ x: reflection }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
