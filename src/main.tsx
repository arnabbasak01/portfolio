import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/dm-sans';
import '@fontsource/jetbrains-mono/latin-400.css';
import './styles/globals.css';
import { Hero, Navigation, ScrollProgress } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';

function Portfolio() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.105 });
    return () => lenis.destroy();
  }, [reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Projects />
        <Skills />
        <Timeline />
      </main>
      <Contact />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Portfolio /></StrictMode>);
