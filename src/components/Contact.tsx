import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Copy, GitFork, BriefcaseBusiness } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile } from '../portfolio';
import { InkReveal } from './InkReveal';

export function Contact() {
  const [feedback, setFeedback] = useState({ text: '', id: 0 });
  const reduced = useReducedMotion();
  const footer = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: footer, offset: ['start end', 'end end'] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.24, 1]);
  const rise = useTransform(scrollYProgress, [0.1, 0.9], [60, 0]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  useEffect(() => {
    if (!feedback.text) return;
    const timer = window.setTimeout(() => setFeedback({ text: '', id: feedback.id }), 3200);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    let text = 'Email copied to clipboard.';
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      text = `Couldn’t copy automatically. Email: ${profile.email}`;
    }
    setFeedback((previous) => ({ text, id: previous.id + 1 }));
  }

  return (
    <footer ref={footer} id="contact" className="contact">
      <motion.div aria-hidden="true" className="lake" style={reduced ? undefined : { scale: zoom }} />
      <div className="shell">
        <motion.div className="contact-main" style={reduced ? undefined : { y: rise }}>
          <p className="eyebrow"><span className="ink-dot" /> Contact</p>
          <h2><InkReveal>Let’s <em>talk.</em></InkReveal></h2>
          <p><InkReveal delay={0.08}>Have a project in mind or want to connect?</InkReveal></p>
          <div className="contact-actions flex flex-wrap items-center gap-3">
            <div onPointerMove={(event) => {
              if (reduced || event.pointerType !== 'mouse') return;
              const bounds = event.currentTarget.getBoundingClientRect();
              x.set((event.clientX - bounds.left - bounds.width / 2) * 0.2);
              y.set((event.clientY - bounds.top - bounds.height / 2) * 0.2);
            }} onPointerLeave={() => { x.set(0); y.set(0); }}>
              <motion.a className="button primary" href={`mailto:${profile.email}`} style={reduced ? undefined : { x: springX, y: springY }}>Get in Touch <ArrowUpRight size={18} /></motion.a>
            </div>
            <button className="button secondary" type="button" onClick={copyEmail}><Copy size={16} /> Copy email</button>
          </div>
          <a className="email-address mono" href={`mailto:${profile.email}`}>{profile.email}</a>
        </motion.div>
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} Arnab Basak</span>
          <div className="footer-links flex flex-wrap items-center">
            <a href={profile.github}><GitFork size={16} /> GitHub</a>
            <a href={profile.linkedin}><BriefcaseBusiness size={16} /> LinkedIn</a>
            <a href="#home">Back to top <ArrowUp size={15} /></a>
          </div>
          <span>Designed and developed by Ascelstack</span>
        </div>
      </div>
      <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">{feedback.text && <p key={feedback.id} className="toast">{feedback.text}</p>}</div>
    </footer>
  );
}
