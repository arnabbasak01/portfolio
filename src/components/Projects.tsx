import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  year: number;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'AI Chat Platform',
    description: 'Real-time chat application with AI-powered responses, built with React and Node.js',
    image: '🤖',
    tags: ['React', 'Node.js', 'WebSocket', 'AI/ML'],
    link: '#',
    year: 2024,
  },
  {
    id: '2',
    title: 'E-Commerce Dashboard',
    description: 'Full-featured admin dashboard for managing products, orders, and analytics',
    image: '📊',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    link: '#',
    year: 2024,
  },
  {
    id: '3',
    title: 'Task Management SaaS',
    description: 'Collaborative task management tool with real-time collaboration features',
    image: '✓',
    tags: ['React', 'Firebase', 'Stripe', 'Framer Motion'],
    link: '#',
    year: 2023,
  },
  {
    id: '4',
    title: 'Data Visualization Tool',
    description: 'Interactive data visualization platform for analyzing complex datasets',
    image: '📈',
    tags: ['D3.js', 'React', 'Python', 'AWS'],
    link: '#',
    year: 2023,
  },
  {
    id: '5',
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness tracking app with workout plans and nutrition tracking',
    image: '💪',
    tags: ['React Native', 'Firebase', 'Redux', 'Expo'],
    link: '#',
    year: 2022,
  },
  {
    id: '6',
    title: 'Code Collaboration IDE',
    description: 'Browser-based IDE for collaborative coding with real-time syntax highlighting',
    image: '💻',
    tags: ['Monaco Editor', 'WebRTC', 'Node.js', 'Docker'],
    link: '#',
    year: 2022,
  },
];

export const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.section
      id="projects"
      ref={ref}
      className="projects section"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container">
        <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Featured Projects</h2>
          <div
            style={{
              width: '60px',
              height: '4px',
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              borderRadius: '2px',
            }}
          />
        </motion.div>

        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem',
          }}
          variants={containerVariants}
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </motion.section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
  onSelect: () => void;
}

const ProjectCard = ({ project, index, isInView, onSelect }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
      style={{
        borderRadius: '12px',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
        background: 'var(--color-bg-secondary)',
        cursor: 'pointer',
        position: 'relative',
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Image */}
      <motion.div
        style={{
          width: '100%',
          height: '200px',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem',
          overflow: 'hidden',
        }}
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        {project.image}
      </motion.div>

      {/* Content */}
      <div style={{ padding: '1.5rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1rem',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{project.title}</h3>
          <span
            style={{
              fontSize: '0.85rem',
              color: 'var(--color-text-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            {project.year}
          </span>
        </div>

        <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>{project.description}</p>

        {/* Tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1.5rem',
          }}
        >
          {project.tags.map((tag, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              style={{
                padding: '0.4rem 0.8rem',
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--color-accent)',
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Arrow */}
        <motion.div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--color-accent)',
            fontSize: '0.95rem',
            fontWeight: 500,
          }}
          animate={{
            x: isHovered ? 8 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          View Details →
        </motion.div>
      </div>
    </motion.div>
  );
};

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  return (
    <motion.div
      className="project-detail-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '1rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-bg)',
          borderRadius: '16px',
          padding: '2rem',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '80vh',
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'var(--color-bg-secondary)',
            border: 'none',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '1.5rem',
          }}
        >
          ✕
        </motion.button>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            paddingRight: '2rem',
          }}
        >
          <div
            style={{
              fontSize: '3rem',
              marginBottom: '1rem',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
              width: '80px',
              height: '80px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {project.image}
          </div>

          <h2 style={{ marginBottom: '1rem' }}>{project.title}</h2>

          <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem' }}>{project.description}</p>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Technologies Used</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'rgba(59, 130, 246, 0.15)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--color-accent)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-block',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              color: 'white',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            View Project →
          </motion.a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
