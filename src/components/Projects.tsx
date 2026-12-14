import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Braces, FileCode2, Folder, GitBranch, Search, Sparkles, Terminal } from 'lucide-react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { projects } from '../portfolio';
import { InkReveal } from './InkReveal';

type Project = (typeof projects)[number];

function Artwork({ theme }: { theme: Project['theme'] }) {
  if (theme === 'stack') return <div className="plates">
    {[2,1,0].map(i => <div key={i} style={{ transform: `translateZ(${-i*8}cqw)` }}/>)}
  </div>;
  if (theme === 'editor') return <div className="editor">
    <div className="toolbar"><i/><i/><i/><b>Kernel Base</b></div>
    <div className="editor-main">
      <aside><Braces/><Search/><GitBranch/><Terminal/></aside>
      <div className="explorer"><strong>EXPLORER</strong><span><Folder/> src</span><span><FileCode2/> index.ts</span></div>
      <div className="source"><span><FileCode2/> index.ts</span>
        <pre><i>1</i>  <b>export const</b> workspace = {'{'}{'\n'}<i>2</i>    name: <em>'Kernel Base'</em>,{'\n'}<i>3</i>    platform: <em>'macOS'</em>,{'\n'}<i>4</i>    ai: <b>true</b>,{'\n'}<i>5</i>  {'}'};</pre>
        <div className="terminal">Terminal<br/>❯ npm run dev <i>▍</i></div>
      </div>
    </div>
  </div>;
  return <div className="pilot">
    <div><Sparkles/> GigPilot AI</div>
    <strong>What are you working on?</strong>
    {['Draft a proposal', 'Improve a gig listing', 'Research pricing'].map(label =>
      <span key={label}>{label}<ArrowUpRight /></span>)}
  </div>;
}

function Preview({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 125, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 125, damping: 18 });
  return <div className={`artwork ${project.theme}`} role="img" aria-label={`Concept illustration for ${project.name}`}
    onPointerMove={event => {
      if (reduced || event.pointerType !== 'mouse') return;
      const box = event.currentTarget.getBoundingClientRect();
      rotateY.set(((event.clientX-box.left)/box.width - 0.5) * 30);
      rotateX.set((0.5 - (event.clientY-box.top)/box.height) * 26);
    }} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
    <motion.div className="tilt" aria-hidden="true" style={reduced ? undefined : { rotateX, rotateY }}>
      <Artwork theme={project.theme} />
    </motion.div>
  </div>;
}

function Exhibit({ index, progress, active, pinned }: {
  index: number; progress: MotionValue<number>; active: boolean; pinned: boolean;
}) {
  const project = projects[index];
  // Each project occupies one stop. Hold it still for the middle 36% of its interval.
  const stops = [index-0.82, index-0.18, index+0.18, index+0.82];
  const x = useTransform(progress, stops, ['103%', '0%', '0%', '-103%']);
  const rotateY = useTransform(progress, stops, [-32,0,0,32]);
  const opacity = useTransform(progress, stops, [0,1,1,0]);
  const scale = useTransform(progress, stops, [0.78,1,1,0.78]);
  return <motion.article className="exhibit" aria-hidden={!active} style={pinned ? { x, rotateY, opacity, scale, pointerEvents: active ? 'auto' : 'none' } : undefined}>
    <Preview project={project} />
    <div className="project-copy">
      <p className="eyebrow">0{index + 1} &nbsp;/&nbsp; {project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <a className="project-link" href={project.live ?? project.source} tabIndex={active ? 0 : -1}>
        {project.live ? 'Visit website' : project.theme === 'pilot' ? 'Docs repository' : 'Source code'} <ArrowUpRight size={18}/>
      </a>
    </div>
  </motion.article>;
}

const desktop = window.matchMedia('(min-width: 768px) and (min-height: 680px)');

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(desktop.matches);
  const reduced = useReducedMotion();
  const pinned = wide && !reduced;
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const resize = () => setWide(desktop.matches);
    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const { scrollYProgress: arriving } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  // Unfold the gallery as it enters, finishing before the horizontal track takes over.
  const rotateX = useTransform(arriving, [0.18, 0.96], [22, 0]);
  const rise = useTransform(arriving, [0.12, 0.96], [70, 0]);
  const zoom = useTransform(arriving, [0.2, 0.96], [0.86, 1]);
  const last = projects.length - 1;
  const position = useTransform(scrollYProgress, [0,1], [0,last]);
  useMotionValueEvent(position, 'change', v => setCurrent(Math.round(v)));
  return <section id="work" className={`showcase${pinned ? ' pinned' : ''}`} ref={ref} aria-labelledby="work-title">
    {pinned && projects.map((project, i) => <span key={project.name} id={`exhibit-${i}`} className="stop" style={{ top: `${i * 100}svh` }} />)}
    <div className="gallery">
      <div className="shell">
        <div className="gallery-top">
          <h2 id="work-title"><InkReveal>Selected <em>work</em></InkReveal></h2>
          {pinned && <div className="scenes">
            <span className="mono" aria-live="polite">0{current+1} / 0{projects.length}</span>
            <a className="circle" href={`#exhibit-${(current+last)%projects.length}`} aria-label="Previous project"><ArrowLeft size={19}/></a>
            <a className="circle" href={`#exhibit-${(current+1)%projects.length}`} aria-label="Next project"><ArrowRight size={19}/></a>
          </div>}
        </div>
        <motion.div className="exhibits" style={pinned ? { transformPerspective: 1300, rotateX, y: rise, scale: zoom } : undefined}>
          {projects.map((project,i) => <Exhibit key={project.name} index={i} progress={position} active={!pinned || current===i} pinned={pinned} />)}
        </motion.div>
        {pinned && <div className="gallery-track"><motion.i style={{ scaleX: scrollYProgress }} /></div>}
      </div>
    </div>
  </section>;
}
