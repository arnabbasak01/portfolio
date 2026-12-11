import { useRef } from 'react';
import { Braces, GraduationCap, Layers, Megaphone } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { InkReveal } from './InkReveal';

const cards = [
  { icon: Megaphone, title: 'Chief Marketing Officer', description: 'At AscelStack, I help shape how we present our services and share our work with prospective clients and partners.' },
  { icon: Layers, title: 'Full-stack development', description: 'I build web projects across the frontend and backend, with a particular interest in SaaS products.', tags: ['Full-stack', 'SaaS'] },
  { icon: GraduationCap, title: 'UEM Jaipur', description: 'Third-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning.' },
  { icon: Braces, title: 'Languages & tooling', tags: ['Python', 'C', 'Java', 'GitHub'] },
];

function SkillRow({ card }: { card: (typeof cards)[number] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Keep the row crossing the reading area at full strength as the others recede.
  const opacity = useTransform(scrollYProgress, [0, 0.30, 0.51, 0.68, 0.93], [0.72, 0.72, 1, 1, 0.72]);
  const Icon = card.icon;

  return (
    <motion.article ref={ref} className="skill-row" style={reduced ? undefined : { opacity }}>
      <Icon className="bento-icon" size={24} strokeWidth={1.6} />
      <div>
        <h3><InkReveal>{card.title}</InkReveal></h3>
        {card.description && <p><InkReveal delay={0.06}>{card.description}</InkReveal></p>}
        {card.tags && <ul className="tags flex flex-wrap gap-2">{card.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
      </div>
    </motion.article>
  );
}

export function Skills() {
  return (
    <section id="about" className="section shell profile-section" aria-labelledby="about-title">
      <div className="profile-heading">
        <p className="eyebrow"><span className="ink-dot" /> Profile</p>
        <h2 id="about-title"><InkReveal>Skills &amp; <em>experience</em></InkReveal></h2>
      </div>
      <div className="skills-list">
        {cards.map((card) => <SkillRow key={card.title} card={card} />)}
      </div>
    </section>
  );
}