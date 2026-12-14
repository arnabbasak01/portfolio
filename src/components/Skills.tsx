import { useRef } from 'react';
import { Braces, GraduationCap, Layers, Megaphone, Search } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { InkReveal } from './InkReveal';

const cards = [
  { icon: Megaphone, title: 'Marketing at AscelStack', description: 'As Chief Marketing Officer, I help prospective clients understand what we build and how it fits their business.' },
  { icon: Search, title: 'Advertising & search', description: 'I can run ad campaigns on Facebook and Instagram. My SEO skills include helping readers find news stories and features through search.', tags: ['Meta Ads', 'SEO', 'Journalistic SEO'] },
  { icon: Layers, title: 'Full-stack development', description: 'I work on both sides of web applications, from the interface to the server. I’m especially interested in SaaS tools for developers and freelancers.' },
  { icon: GraduationCap, title: 'UEM Jaipur', description: 'I’m in my third year of Computer Science and Engineering, specializing in artificial intelligence and machine learning.' },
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
        {card.tags && <ul className="tags">{card.tags.map((tag, index) =>
          <motion.li key={tag} initial={reduced ? false : { y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
            transition={{ delay: reduced ? 0 : index * 0.08 }}>{tag}</motion.li>
        )}</ul>}
      </div>
    </motion.article>
  );
}

export function Skills() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-11%', '0%']);
  return (
    <section ref={section} id="skills" className="section shell profile-section" aria-labelledby="skills-title">
      <div className="profile-heading">
        <p className="eyebrow"><span className="ink-dot" /> Expertise</p>
        <h2 id="skills-title"><InkReveal>Skills &amp; <em>experience</em></InkReveal></h2>
        <div className="portrait"><motion.img loading="lazy" alt="" src="/gate.webp" style={reduced ? undefined : { y }} /></div>
      </div>
      <div className="skills-list">
        {cards.map((card) => <SkillRow key={card.title} card={card} />)}
      </div>
    </section>
  );
}
