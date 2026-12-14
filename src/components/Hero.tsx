import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { inkEase } from './InkReveal';
import { Socials } from './Socials';
import { Sound } from './Sound';
import { Flock, Location, ScrollSeal } from './Sky';

const scenes = [
  { file: 'summit', label: 'The summit' },
  { file: 'lake', label: 'Moonlit lake' },
  { file: 'gate', label: 'Autumn falls' },
];
const links = { home: 'Home', about: 'About', work: 'Work', skills: 'Skills', journey: 'Journey' };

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

export function Hero({ progress: p }: { progress: MotionValue<number> }) {
  const [index, select] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const scene = scenes[index];
  const scale = useTransform(p, [0, .28, .8], [1, 1.28, 1.53]);
  const fade = useTransform(p, [.015, .16], [1, 0]);
  const lift = useTransform(p, [0, .2], ['0%', '-27%']);
  const first = useTransform(p, [0, .2], ['0%', '-24%']);
  const last = useTransform(p, [0, .2], ['0%', '20%']);
  const controls = useTransform(p, [0, .09], [1, 0]);
  const controlsVisible = useTransform(p, v => v >= .09 ? 'hidden' : 'visible');
  const titleVisible = useTransform(p, v => v >= .16 ? 'hidden' : 'visible');
  const x = useSpring(0, { stiffness: 55, damping: 20 });
  const dy = useSpring(0, { stiffness: 55, damping: 20 });
  const reveal = (delay: number) => ({
    initial: reduced ? false as const : { y: '100%', opacity: 0 },
    animate: { y: 0, opacity: 1 }, transition: { delay, duration: 0.97, ease: inkEase },
  });
  return (
    <section ref={ref} className={`hero${visible ? ' playing' : ''}`} aria-labelledby="name"
      onPointerMove={e => {
        if (reduced || e.pointerType !== 'mouse') return;
        x.set((0.5 - e.clientX / window.innerWidth) * 19);
        dy.set((0.5 - e.clientY / window.innerHeight) * 12);
      }} onPointerLeave={() => { x.set(0); dy.set(0); }}>
      <motion.div className="panorama" aria-hidden="true" style={reduced ? undefined : { scale }}>
        <motion.div className="scenery" style={reduced ? undefined : { x, y: dy }}
          initial={reduced ? false : { scale: 1.13 }} animate={{ scale: 1 }}
          transition={{ duration: 2.1, ease: inkEase }}>
          <AnimatePresence initial={false}>
            <motion.img key={scene.file} src={`/${scene.file}.webp`} alt="" fetchPriority="high"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.1 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.95, ease: inkEase }} />
          </AnimatePresence>
        </motion.div>
        {index === 0 && <Flock progress={p} />}
        {!reduced && <Wind />}
      </motion.div>
      <motion.div className="shell introduction" style={reduced ? undefined : { opacity: fade, y: lift, visibility: titleVisible }}>
        <motion.p className="eyebrow" {...reveal(0)}><Location /></motion.p>
        <h1 id="name">
          <motion.span className="mask" style={reduced ? undefined : { x: first }}><motion.span {...reveal(0.06)}>Arnab</motion.span></motion.span>{' '}
          <motion.span className="mask surname" style={reduced ? undefined : { x: last }}>
            <motion.em {...reveal(0.16)}>Basak<span className="period">.</span></motion.em>
            <motion.svg className="brush" viewBox="0 0 320 20" aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .55, duration: .75, ease: inkEase }}>
              <path d="M0 14Q126 -5 292 7L318 11Q161 3 21 17l8-3-24 3 12-4zM19 18Q114 3 267 10Q132 5 19 19M72 5Q184 -4 294 6Q182 0 72 6"/>
            </motion.svg>
          </motion.span>
        </h1>
        <motion.p className="role" {...reveal(0.25)}>Full-stack developer <em>&amp;</em> CMO at <a href="https://ascelstack.com">AscelStack</a></motion.p>
        <motion.div className="hero-actions" {...reveal(0.32)}>
          <a href="#work" className="button primary">View my work <ArrowDownRight size={19} /></a>
          <Socials />
        </motion.div>
      </motion.div>
      <motion.div className="shell hero-base" style={reduced ? undefined : { opacity: controls, visibility: controlsVisible }}>
        <Sound />
        <ScrollSeal progress={p} />
        <div className="scenes" role="group" aria-label="Landscape">
          <span className="scene-count mono" aria-live="polite" aria-atomic="true">
            <motion.span key={scene.label} className="scene-label" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{opacity: 1, y: 0}}>{scene.label}</motion.span>
            <span className="sr-only">Scene </span>0{index + 1}
            <span className="track"><motion.i animate={{scaleX: (index+1)/scenes.length}}/></span>
            <span className="sr-only"> of </span><span>03</span>
          </span>
          <button className="circle" aria-label="Previous landscape" onClick={() => select((index + scenes.length - 1) % scenes.length)}><ArrowLeft size={18}/></button>
          <button className="circle" aria-label="Next landscape" onClick={() => select((index + 1) % scenes.length)}><ArrowRight size={18}/></button>
        </div>
      </motion.div>
    </section>
  );
}
