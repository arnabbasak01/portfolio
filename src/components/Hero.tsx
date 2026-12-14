import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { inkEase } from './InkReveal';
import { Socials } from './Socials';
import { Sound } from './Sound';

const scenes = [
  { file: 'summit', label: 'Sunset on the summit' },
  { file: 'lake', label: 'Moonlit lake' },
  { file: 'gate', label: 'Autumn falls' },
];
const links = { home: 'Home', work: 'Work', about: 'About', journey: 'Journey' };

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (e: Event) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return <header className="site-header">
    <nav ref={nav} className="shell nav" aria-label="Main navigation" onClick={e => {
      if ((e.target as Element).closest('a')) setOpen(false);
    }}>
      <a href="#home" aria-label="Arnab Basak home"><img src="/mark.svg" width="56" height="39" alt="" /></a>
      <button className="menu-toggle circle" ref={toggle} aria-expanded={open} aria-controls="sections" aria-label="Menu" onClick={() => setOpen(!open)}>
        {open ? <X size={19}/> : <Menu size={19}/>}
      </button>
      <div className={`nav-links${open ? ' open' : ''}`} id="sections">
        {Object.entries(links).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
      <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={17} /></a>
    </nav>
  </header>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const eased = useSpring(scrollYProgress, { stiffness: 150, damping: 27, restDelta: 0.001 });
  const reduced = useReducedMotion();
  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reduced ? scrollYProgress : eased }} />;
}

function Wind() {
  return <div className="wind" aria-hidden="true">
    {Array.from({ length: 33 }, (_, i) => <i key={i} style={{
      left: `${(i * 73) % 103}%`, bottom: `${(i * 53) % 86 - 9}%`,
      animationDelay: `-${(i * 5.43) % 13}s`, animationDuration: `${7 + i % 7}s`,
    }} />)}
  </div>;
}

export function Hero() {
  const [index, select] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const scene = scenes[index];
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Keep the horizon in frame longer than the lettering, moving toward the traveler.
  const y = useTransform(p, [0, 1], ['0%', '46%']);
  const scale = useTransform(p, [0, 1], [1, 1.38]);
  const fade = useTransform(p, [0, 0.62], [1, 0]);
  const lift = useTransform(p, [0, 1], ['0%', '-18%']);
  const x = useSpring(0, { stiffness: 55, damping: 20 });
  const dy = useSpring(0, { stiffness: 55, damping: 20 });
  const reveal = (delay: number) => ({
    initial: reduced ? false as const : { y: '100%', opacity: 0 },
    animate: { y: 0, opacity: 1 }, transition: { delay, duration: 0.97, ease: inkEase },
  });
  return (
    <section id="home" ref={ref} className={`hero${visible ? ' playing' : ''}`} aria-labelledby="name"
      onPointerMove={e => {
        if (reduced || e.pointerType !== 'mouse') return;
        x.set((0.5 - e.clientX / window.innerWidth) * 19);
        dy.set((0.5 - e.clientY / window.innerHeight) * 12);
      }} onPointerLeave={() => { x.set(0); dy.set(0); }}>
      <motion.div className="panorama" aria-hidden="true" style={reduced ? undefined : { y, scale }}>
        <motion.div className="scenery" style={reduced ? undefined : { x, y: dy }}>
          <AnimatePresence initial={false}>
            <motion.img key={scene.file} src={`/${scene.file}.webp`} alt="" fetchPriority="high"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.1 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.95, ease: inkEase }} />
          </AnimatePresence>
        </motion.div>
        {!reduced && <Wind />}
      </motion.div>
      <motion.div className="shell introduction" style={reduced ? undefined : { opacity: fade, y: lift }}>
        <motion.p className="eyebrow" {...reveal(0)}><span className="stroke"/>Portfolio &nbsp;/&nbsp; {new Date().getFullYear()}</motion.p>
        <h1 id="name">
          <span className="mask"><motion.span {...reveal(0.06)}>Arnab</motion.span></span>{' '}
          <span className="mask"><motion.em {...reveal(0.16)}>Basak<span className="period">.</span></motion.em></span>
        </h1>
        <motion.p className="role" {...reveal(0.25)}>Full-stack developer <em>&amp;</em> CMO at <a href="https://ascelstack.com">AscelStack</a></motion.p>
        <motion.div className="hero-actions" {...reveal(0.32)}>
          <a href="#work" className="button primary">View my work <ArrowDownRight size={19} /></a>
          <Socials />
        </motion.div>
      </motion.div>
      <div className="shell hero-base">
        <Sound />
        <a className="scroll-cue eyebrow" href="#work"><ArrowDown size={16} /> Scroll to explore</a>
        <div className="scenes" role="group" aria-label="Landscape">
          <span className="scene-count mono" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{scene.label}, scene </span>0{index + 1}
            <span className="track"><motion.i animate={{scaleX: (index+1)/scenes.length}}/></span>
            <span className="sr-only"> of </span><span>03</span>
          </span>
          <button className="circle" aria-label="Previous landscape" onClick={() => select((index + scenes.length - 1) % scenes.length)}><ArrowLeft size={18}/></button>
          <button className="circle" aria-label="Next landscape" onClick={() => select((index + 1) % scenes.length)}><ArrowRight size={18}/></button>
        </div>
      </div>
    </section>
  );
}
