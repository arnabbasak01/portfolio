import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

import { InkReveal } from './InkReveal';

const milestones = [
  { label: 'Recognition', title: 'First place · Engineers’ Day', description: 'Won first place in UEM Jaipur’s internal Engineers’ Day competition.' },
  { label: 'Education', title: 'CSE (AI & ML) · UEM Jaipur', description: 'Currently in my third year of Computer Science and Engineering.' },
  { label: 'Professional learning', title: 'Cybersecurity', description: 'Cybersecurity studies alongside my work in software development.' },
];

function Milestone({ item, progress, index }: { item: typeof milestones[number]; progress: MotionValue<number>; index: number }) {
  // Equal-height rows center each node at (index + 0.5) / total along the line.
  const threshold = (index + 0.5) / milestones.length;
  const opacity = useTransform(progress, [Math.max(0, threshold - 0.025), threshold], [0, 1]);
  const reveal = useTransform(progress, [threshold - 0.16, threshold], [0.48, 1]);
  const y = useTransform(progress, [threshold - 0.16, threshold], [22, 0]);
  const reduced = useReducedMotion();
  return (
    <li className="milestone">
      <span className="milestone-node" aria-hidden="true"><motion.i style={{ opacity: reduced ? 1 : opacity }} /></span>
      <motion.article style={reduced ? undefined : { y, opacity: reveal }}>
        <p className="mono milestone-label">{item.label}</p>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </motion.article>
    </li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const chapter = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: entering } = useScroll({ target: chapter, offset: ['start end', 'center center'] });
  const washOpacity = useTransform(entering, [0.13, 0.82], [0, 1]);
  const washScale = useTransform(entering, [0, 0.92], [0.7, 1]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
  return (
    <section id="journey" ref={chapter} className="section shell journey" aria-labelledby="journey-title">
      <motion.div className="journey-wash" aria-hidden="true" style={{ opacity: reduced ? 1 : washOpacity, scale: reduced ? 1 : washScale }} />
      <p className="eyebrow"><span className="ink-dot" /> Journey</p>
      <h2 id="journey-title"><InkReveal>Learning &amp; <em>recognition</em></InkReveal></h2>
      <div className="timeline" ref={ref}>
        <div className="timeline-line" aria-hidden="true"><motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} /></div>
        <ol className="timeline-list">{milestones.map((item, index) => <Milestone key={item.title} item={item} index={index} progress={scrollYProgress} />)}</ol>
      </div>
    </section>
  );
}
