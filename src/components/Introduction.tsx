import { ArrowDownRight } from 'lucide-react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

export function Introduction({ progress, staticLayout }: { progress: MotionValue<number>; staticLayout?: boolean }) {
  // Match the paper on the display, then bring the foreground and copy in separately.
  const opacity = useTransform(progress, [.79, .875], [0, 1]);
  const visibility = useTransform(progress, p => p <= .79 ? 'hidden' : 'visible');
  const valley = useTransform(progress, [.8, 1], ['-12%', '0%']);
  const sunrise = useTransform(progress, [.82, .98], ['38%', '0%']);
  const scale = useTransform(progress, [.82, .98], [.55, 1]);
  const figure = useTransform(progress, [.83, .99], ['22%', '0%']);
  const signature = useTransform(progress, [.94, 1], [0, 1]);
  const portrait = useTransform(progress, [.8, .91], [0, 1]);
  const copy = useTransform(progress, [.81, .92], [0, 1]);
  const y = useTransform(progress, [.81, .96], [58, 0]);

  return (
    <motion.section id={staticLayout ? 'about' : undefined} className="introduction-page" aria-labelledby="about-title"
      style={staticLayout ? undefined : { opacity, visibility }}>
      <motion.img className="valley" src="/hero-valley.webp" alt="" loading="lazy"
        style={staticLayout ? undefined : { y: valley }} />
      <div className="shell story">
        <motion.div className="story-copy" style={staticLayout ? undefined : { opacity: copy, y }}>
          <p className="eyebrow"><span className="stroke" /> About me</p>
          <h2 id="about-title">Hi, I’m <em>Arnab.</em></h2>
          <p>I build software and help people discover it. I’ve worked on Kernel Base, a code editor for macOS, and GigPilot AI, a toolkit that helps freelancers write proposals and price their work.</p>
          <p>As Chief Marketing Officer at AscelStack, I help explain what our team builds and who it’s for. I’m also studying computer science with a focus on AI and machine learning at UEM Jaipur.</p>
          <a className="project-link" href="#work">Explore my work <ArrowDownRight size={19} /></a>
        </motion.div>
        <motion.div className="illustration" aria-hidden="true" style={staticLayout ? undefined : { opacity: portrait }}>
          <motion.div className="paper-sun" style={staticLayout ? undefined : { y: sunrise, scale }} />
          <motion.img src="/intro-traveler.webp" alt="" width="920" height="841" loading="lazy"
            style={staticLayout ? undefined : { y: figure }} />
          <motion.span className="seal" style={staticLayout ? undefined : { opacity: signature, scale: signature }}>A<br/>B</motion.span>
        </motion.div>
      </div>
    </motion.section>
  );
}
