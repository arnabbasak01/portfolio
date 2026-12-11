import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { profile } from '../portfolio';
import { OpeningTraveler, type OpeningPhase } from './HeroOpening';
import { inkEase } from './InkReveal';

const revealEase = [0.16, 1, 0.3, 1] as const;
const tags = [
  { label: 'Full-stack', href: '#about', restingAngle: -2, swing: 4 },
  { label: 'AI & ML', href: '#journey', restingAngle: 1, swing: -6 },
  { label: 'SaaS', href: '#work', restingAngle: -1, swing: 4 },
  { label: 'AscelStack', href: 'https://ascelstack.com', restingAngle: 2, swing: -5 },
];

function isOpening(phase: OpeningPhase) {
  return phase === 'opening' || phase === 'skipping';
}

export function Navigation({ phase }: { phase: OpeningPhase }) {
  const waiting = isOpening(phase);
  return (
    <motion.header
      className="site-header"
      initial={false}
      animate={{ opacity: waiting ? 0 : 1 }}
      transition={phase === 'revealing' ? { duration: 1, delay: 0.6 } : { duration: 0 }}
    >
      <nav className="shell nav" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Arnab Basak home">
          <span className="monogram" aria-hidden="true">AB</span>
          <span className="wordmark-name">Arnab Basak</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">Profile</a>
          <a href="#journey">Journey</a>
        </div>
        <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={15} /></a>
      </nav>
    </motion.header>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const eased = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 });
  const reduced = useReducedMotion();
  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reduced ? scrollYProgress : eased }} />;
}

function RidgeImage({ far = false }: { far?: boolean }) {
  return (
    <img
      src={far ? "/hero-valley.webp" : "/ink-ridge.webp"}
      srcSet={far ? "/hero-valley-small.webp 960w, /hero-valley.webp 1672w" : "/ink-ridge-small.webp 900w, /ink-ridge.webp 1536w"}
      sizes="100vw"
      width={far ? 1672 : 1536}
      height={far ? 941 : 1024}
      fetchPriority={far ? 'high' : 'auto'}
      alt=""
    />
  );
}

function HangingTag({ tag, progress }: { tag: (typeof tags)[number]; progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  const rotate = useTransform(progress, [0, 0.23, 0.55, 1], [tag.restingAngle, tag.restingAngle + tag.swing, tag.restingAngle - tag.swing * 0.3, tag.restingAngle]);
  return (
    <motion.li style={{ rotate: reduced ? tag.restingAngle : rotate }}>
      <a href={tag.href}><span>{tag.label}</span></a>
    </motion.li>
  );
}

export function Hero({ phase }: { phase: OpeningPhase }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const waiting = isOpening(phase);
  const transitioning = phase === 'revealing';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const { scrollY } = useScroll();

  // Translate each plane by its share of 18% of the scene height. Nearer layers linger less.
  const farY = useTransform(scrollYProgress, [0, 1], ['0%', '16.8%']);
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '13.8%']);
  const branchY = useTransform(scrollYProgress, [0, 1], ['0%', '6.9%']);
  const rightY = useTransform(scrollYProgress, [0, 1], ['0%', '4.2%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const fogProgress = useTransform(scrollY, [0, 520], [0.25, 1]);
  const fogScale = useSpring(fogProgress, { stiffness: 38, damping: 17, mass: 1 });

  const reveal = (delay: number, duration = 0.9, rise = '28%') => ({
    initial: false as const,
    animate: waiting ? { y: rise, opacity: 0 } : { y: '0%', opacity: 1 },
    transition: transitioning ? { duration, delay, ease: revealEase } : { duration: 0 },
  });

  return (
    <section
      id="home"
      ref={ref}
      className={`hero${waiting ? ' hero-opening' : ''}${visible && !reduced ? ' hero-wind-running' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-landscape" aria-hidden="true">
        <motion.div className="hero-art hero-art-far" style={reduced ? undefined : { y: farY }}><RidgeImage far /></motion.div>
        <motion.div className="hero-art hero-art-mid" style={reduced ? undefined : { y: midY }}><RidgeImage /></motion.div>
        <motion.div className="hero-side hero-side-left" style={reduced ? undefined : { y: branchY }}>
          <motion.img src="/juniper-bough.webp" width="1536" height="1024" alt=""
            initial={false} animate={{ x: waiting ? '0%' : '-16%' }} transition={{ duration: transitioning ? 1.4 : 0, ease: inkEase }} />
        </motion.div>
        <motion.div className="hero-side hero-side-right" style={reduced ? undefined : { y: rightY }}>
          <motion.img src="/juniper-bough.webp" width="1536" height="1024" alt=""
            initial={false} animate={{ x: waiting ? '0%' : '16%' }} transition={{ duration: transitioning ? 1.4 : 0, ease: inkEase }} />
        </motion.div>
        <motion.div className="hero-fog" style={{ scaleY: reduced ? 0.45 : fogScale }} />
      </div>

      {!reduced && <div className="hero-wind" aria-hidden="true">{['a', 'b', 'c', 'd', 'e', 'f'].map((particle) => <i key={particle} />)}</div>}
      {phase !== 'ready' && <OpeningTraveler leaving={transitioning} />}

      <div className="shell hero-inner">
        <motion.h1 id="hero-title" className="display-name" style={reduced ? undefined : { y: titleY, scale: titleScale }}>
          <motion.span {...reveal(0.25, 1.6, '45%')}>Arnab Basak</motion.span>
        </motion.h1>
        <div className="hero-details">
          <div className="hero-intro">
            <div className="reveal-mask"><motion.p {...reveal(0.7)} className="eyebrow hero-kicker">
              <span className="ink-dot" /> Full-stack developer <span className="role-divider">/</span> AscelStack CMO
            </motion.p></div>
            <div className="reveal-mask"><motion.p {...reveal(0.55, 0.9, '98%')} className="hero-statement">I build software and<br /> lead marketing.</motion.p></div>
            <div className="reveal-mask"><motion.p {...reveal(0.88)} className="hero-lead">
              I’m in my third year of Computer Science and Engineering at UEM Jaipur, specializing in AI and machine learning. I build full-stack projects and serve as Chief Marketing Officer at AscelStack.
            </motion.p></div>
            <motion.div className="hero-actions" {...reveal(0.75)}>
              <a href="#work" className="button primary">Explore my work <ArrowDownRight size={19} /></a>
              <a href={profile.github} className="text-link hero-social">GitHub <ArrowUpRight size={15} /></a>
            </motion.div>
          </div>

          <motion.div className="hanging-labels" {...reveal(0.8)}>
            <img src="/juniper-bough.webp" width="1536" height="1024" alt="" aria-hidden="true" />
            <ul aria-label="Portfolio topics">{tags.map((tag) => <HangingTag key={tag.label} tag={tag} progress={scrollYProgress} />)}</ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}