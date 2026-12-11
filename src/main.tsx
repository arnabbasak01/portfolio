import { StrictMode, useEffect, useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles/globals.css';
import { Hero, Navigation, ScrollProgress } from './components/Hero';
import { OpeningSkip, useHeroOpening } from './components/HeroOpening';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';

function Portfolio() {
  const reduced = useReducedMotion();
  const { phase, locked, skip } = useHeroOpening(reduced);
  const waiting = phase === 'opening' || phase === 'skipping';
  const content = useRef<HTMLDivElement>(null);
  const scroll = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085, wheelMultiplier: 0.9 });
    scroll.current = lenis;
    if (content.current?.inert) lenis.stop();
    return () => {
      lenis.destroy();
      scroll.current = null;
    };
  }, [reduced]);

  useLayoutEffect(() => {
    const page = content.current;
    if (!page) return;
    page.inert = locked;
    document.documentElement.classList.toggle('opening-locked', locked);
    if (locked) {
      scroll.current?.stop();
      window.scrollTo(0, 0);
    }
    else scroll.current?.start();
    return () => {
      page.inert = false;
      document.documentElement.classList.remove('opening-locked');
    };
  }, [locked]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={content} className="portfolio">
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <Navigation phase={phase} />
        <main id="main" tabIndex={-1}>
          <Hero phase={phase} />
          <Projects />
          <Skills />
          <Timeline />
        </main>
        <Contact />
      </div>
      {waiting && <OpeningSkip skip={skip} />}
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Portfolio /></StrictMode>);