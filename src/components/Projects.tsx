import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Braces, Layers3, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { profile, projects } from '../portfolio';
import { InkFragments } from './Branches';
import { InkReveal } from './InkReveal';

type Project = (typeof projects)[number];

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={`project-preview preview-${project.theme}`} role="img" aria-label={`Illustrative interface for ${project.name}`}>
      <div className="mock-window" aria-hidden="true">
        <div className="mock-chrome"><i /><i /><i /><span>{project.name}</span></div>
        {project.theme === 'editor' ? (
          <div className="mock-editor">
            <aside><Braces size={16} /><span>EXPLORER</span><span>src</span><b>index.ts</b></aside>
            <div className="mock-code">
              <div>index.ts</div>
              <pre><span>1</span>  <b>export const</b> workspace = {'{'}{'\n'}<span>2</span>    name: <em>'Kernel Base'</em>,{'\n'}<span>3</span>    type: <em>'code-editor'</em>,{'\n'}<span>4</span>  {'}'};</pre>
            </div>
          </div>
        ) : project.theme === 'stack' ? (
          <div className="mock-brand">
            <Layers3 size={21} strokeWidth={1.5} />
            <span>ASCELSTACK</span>
            <strong>Build for growth.</strong>
            <small>Digital products &amp; services</small>
          </div>
        ) : (
          <div className="mock-pilot">
            <div><Sparkles size={18} /> GigPilot AI</div>
            <strong>Your freelance toolkit</strong>
            <ul><li>Proposals <ArrowRight size={13} /></li><li>Gig listings <ArrowRight size={13} /></li><li>Pricing research <ArrowRight size={13} /></li></ul>
          </div>
        )}
      </div>
      <span className="preview-caption mono" aria-hidden="true">Illustrative preview</span>
    </div>
  );
}

function ProjectScene({ project, index }: { project: Project; index: number }) {
  const scene = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const reverse = index % 2 === 1;
  const { scrollYProgress: crossing } = useScroll({ target: scene, offset: ['start end', 'end start'] });
  const { scrollYProgress: pinned } = useScroll({ target: scene, offset: ['start start', 'end end'] });

  // The card arrives in document flow, holds for one viewport, then rises out with its stage.
  // Artwork keeps drifting across this hold, independently of the card.
  const branchY = useTransform(crossing, [0, 0.23, 0.38, 0.68, 1], [116, 76, 35, -100, -152]);
  const branchX = useTransform(crossing, [0, 1], reverse ? [16, -26] : [-16, 26]);
  const previewY = useTransform(crossing, [0.06, 0.26], [18, 0]);
  const previewScale = useTransform(crossing, [0.05, 0.25], [0.96, 1]);
  const veil = useTransform(crossing, [0.045, 0.245], ['0%', reverse ? '-112%' : '112%']);
  const drawAcross = useTransform(crossing, [0.055, 0.19], [0, 1]);
  const drawDown = useTransform(crossing, [0.10, 0.235], [0, 1]);

  return (
    <article className={`project-scene${reverse ? ' project-scene-reverse' : ''}`} ref={scene} aria-labelledby={`project-title-${index}`}>
      <div className="project-stage">
        <motion.div className="project-bough" aria-hidden="true" style={reduced ? undefined : { x: branchX, y: branchY }}>
          <img src="/juniper-bough.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async" />
        </motion.div>
        {!reduced && <InkFragments progress={pinned} />}
        <div className="shell project-stage-inner">
          <div className="project-card">
            <div className="card-rules" aria-hidden="true">
              <motion.i className="card-rule rule-top" style={{ scaleX: reduced ? 1 : drawAcross }} />
              <motion.i className="card-rule rule-bottom" style={{ scaleX: reduced ? 1 : drawAcross }} />
              <motion.i className="card-rule rule-left" style={{ scaleY: reduced ? 1 : drawDown }} />
              <motion.i className="card-rule rule-right" style={{ scaleY: reduced ? 1 : drawDown }} />
            </div>
            <div className="preview-reveal">
              <motion.div style={reduced ? undefined : { y: previewY, scale: previewScale }}><ProjectPreview project={project} /></motion.div>
              {!reduced && <motion.span className="preview-veil" aria-hidden="true" style={{ x: veil }} />}
            </div>
            <div className="project-detail">
              <p className="mono project-category"><InkReveal>{project.category}</InkReveal></p>
              <h3 id={`project-title-${index}`}><InkReveal delay={0.045}>{project.name}</InkReveal></h3>
              <p><InkReveal delay={0.09}>{project.summary}</InkReveal></p>
              <ul className="tags flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => <li key={tag}><InkReveal delay={0.12 + tagIndex * 0.055}>{tag}</InkReveal></li>)}
              </ul>
            </div>
            <div className="project-links">
              {project.live && <a className="project-link" href={project.live}>Live site <ArrowUpRight size={15} /></a>}
              {project.source && <a className="project-link" href={project.source}>{project.theme === 'pilot' ? 'Docs repository' : 'Source code'} <ArrowUpRight size={15} /></a>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const opening = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: opening, offset: ['start end', 'end center'] });
  const brushScale = useTransform(scrollYProgress, [0.08, 0.77], [0.04, 1]);
  return (
    <section id="work" className="showcase" aria-labelledby="work-title">
      <div ref={opening} className="work-opening">
        <div className="shell section-heading">
          <p className="eyebrow"><span className="ink-dot" /> Projects</p>
          <div className="heading-row">
            <h2 id="work-title"><InkReveal>Selected <em>work</em></InkReveal></h2>
            <a className="text-link" href={profile.github}>GitHub profile <ArrowUpRight size={16} /></a>
          </div>
          <motion.div aria-hidden="true" className="work-brush" style={{ scaleX: reduced ? 1 : brushScale }} />
        </div>
      </div>
      {projects.map((project, index) => <ProjectScene key={project.name} project={project} index={index} />)}
    </section>
  );
}