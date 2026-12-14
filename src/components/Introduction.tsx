import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { InkReveal } from './InkReveal';

export function Introduction() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Separate the valley, sun and foreground so they pass the reader at different speeds.
  const valley = useTransform(progress, [0, 1], ['-12%', '0%']);
  const sunrise = useTransform(progress, [0.05, 0.55, 1], ['48%', '0%', '-15%']);
  const scale = useTransform(progress, [0.05, 0.55], [0.76, 1]);
  const figure = useTransform(progress, [0, 0.48, 1], ['12%', '0%', '-8%']);
  const signature = useTransform(progress, [0.16, 0.47], [0, 1]);

  return (
    <section ref={ref} id="about" className="introduction-page" aria-labelledby="about-title">
      <motion.img className="valley" src="/hero-valley.webp" alt="" loading="lazy"
        style={reduced ? undefined : { y: valley }} />
      <div className="shell story">
        <div className="story-copy">
          <p className="eyebrow"><span className="stroke" /> About me</p>
          <h2 id="about-title"><InkReveal>Hi, I’m <em>Arnab.</em></InkReveal></h2>
          <p><InkReveal delay={0.06}>I build software and help people discover it. I’ve worked on Kernel Base, a code editor for macOS, and GigPilot AI, a toolkit that helps freelancers write proposals and price their work.</InkReveal></p>
          <p><InkReveal delay={0.12}>As Chief Marketing Officer at AscelStack, I help explain what our team builds and who it’s for. I’m also studying computer science with a focus on AI and machine learning at UEM Jaipur.</InkReveal></p>
          <a className="project-link" href="#work">Explore my work <ArrowDownRight size={19} /></a>
        </div>
        <div className="illustration" aria-hidden="true">
          <motion.div className="paper-sun" style={reduced ? undefined : { y: sunrise, scale }} />
          <motion.img src="/intro-traveler.webp" alt="" width="920" height="841" loading="lazy"
            style={reduced ? undefined : { y: figure }} />
          <motion.span className="seal" style={reduced ? undefined : { opacity: signature, scale: signature }}>A<br/>B</motion.span>
        </div>
      </div>
    </section>
  );
}
