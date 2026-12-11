import { motion, useTransform, type MotionValue } from 'framer-motion';

const fragments = [
  { left: '11%', top: '24%', spin: -32, distance: 49 },
  { left: '26%', top: '67%', spin: 37, distance: 25 },
  { left: '46%', top: '15%', spin: 66, distance: 41 },
  { left: '61%', top: '74%', spin: -24, distance: 59 },
  { left: '76%', top: '43%', spin: 23, distance: 37 },
  { left: '94%', top: '61%', spin: 58, distance: 52 },
];

function InkFragment({ progress, fragment }: { progress: MotionValue<number>; fragment: typeof fragments[number] }) {
  const { left, top, spin, distance } = fragment;
  const y = useTransform(progress, [0, 1], [-distance, distance]);
  const x = useTransform(progress, [0, 1], [-distance / 2, distance / 2]);
  const rotate = useTransform(progress, [0, 1], [spin, spin + 112]);
  return <motion.i className="ink-fragment" style={{ left, top, x, y, rotate }} />;
}

export function InkFragments({ progress }: { progress: MotionValue<number> }) {
  return <div className="ink-fragments" aria-hidden="true">{fragments.map((fragment) => <InkFragment key={fragment.left} progress={progress} fragment={fragment} />)}</div>;
}