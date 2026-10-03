import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'tools' | 'databases';
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', icon: '⚛️', category: 'frontend' },
  { name: 'TypeScript', icon: '📘', category: 'frontend' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'frontend' },
  { name: 'Vue.js', icon: '💚', category: 'frontend' },
  { name: 'Next.js', icon: '▲', category: 'frontend' },
  { name: 'Framer Motion', icon: '✨', category: 'frontend' },

  // Backend
  { name: 'Node.js', icon: '🟢', category: 'backend' },
  { name: 'Python', icon: '🐍', category: 'backend' },
  { name: 'Express', icon: '⚡', category: 'backend' },
  { name: 'GraphQL', icon: '📊', category: 'backend' },
  { name: 'REST APIs', icon: '🔌', category: 'backend' },
  { name: 'WebSockets', icon: '🔗', category: 'backend' },

  // Tools
  { name: 'Git', icon: '📦', category: 'tools' },
  { name: 'Docker', icon: '🐳', category: 'tools' },
  { name: 'AWS', icon: '☁️', category: 'tools' },
  { name: 'CI/CD', icon: '🔄', category: 'tools' },
  { name: 'Figma', icon: '🎭', category: 'tools' },
  { name: 'Linux', icon: '🐧', category: 'tools' },

  // Databases
  { name: 'PostgreSQL', icon: '🐘', category: 'databases' },
  { name: 'MongoDB', icon: '🍃', category: 'databases' },
  { name: 'Redis', icon: '🔴', category: 'databases' },
  { name: 'Firebase', icon: '🔥', category: 'databases' },
  { name: 'MySQL', icon: '🗄️', category: 'databases' },
  { name: 'Elasticsearch', icon: '🔍', category: 'databases' },
];

const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'Tools & DevOps',
  databases: 'Databases',
};

export const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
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

  const categories = ['frontend', 'backend', 'tools', 'databases'] as const;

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
    hidden: { opacity: 0, y: 20 },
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
      id="skills"
      ref={ref}
      className="skills section"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container">
        <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Skills & Technologies</h2>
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}
          variants={containerVariants}
        >
          {categories.map((category, categoryIndex) => {
            const categorySkills = skills.filter((s) => s.category === category);

            return (
              <motion.div
                key={category}
                variants={itemVariants}
                onMouseEnter={() => setHoveredCategory(category)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{
                  padding: '2rem',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg-secondary)',
                  transition: 'all 0.3s ease',
                  opacity:
                    hoveredCategory === null || hoveredCategory === category ? 1 : 0.5,
                }}
              >
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                  {categoryLabels[category]}
                </h3>

                <motion.div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                    gap: '1rem',
                  }}
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                      },
                    },
                  }}
                >
                  {categorySkills.map((skill, i) => (
                    <SkillItem
                      key={skill.name}
                      skill={skill}
                      index={i}
                      isHovered={hoveredSkill === skill.name}
                      onHover={() => setHoveredSkill(skill.name)}
                      onHoverEnd={() => setHoveredSkill(null)}
                      isInView={isInView}
                    />
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

interface SkillItemProps {
  skill: Skill;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onHoverEnd: () => void;
  isInView: boolean;
}

const SkillItem = ({
  skill,
  index,
  isHovered,
  onHover,
  onHoverEnd,
  isInView,
}: SkillItemProps) => {
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.05,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      onMouseEnter={onHover}
      onMouseLeave={onHoverEnd}
      whileHover={{ scale: 1.1, y: -4 }}
      style={{
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid var(--color-border)',
        background: 'var(--color-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
      }}
    >
      <motion.span
        style={{
          fontSize: '2rem',
        }}
        animate={{
          scale: isHovered ? 1.2 : 1,
          rotate: isHovered ? 5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {skill.icon}
      </motion.span>
      <span
        style={{
          fontSize: '0.85rem',
          fontWeight: 500,
          textAlign: 'center',
          color: 'var(--color-text-secondary)',
        }}
      >
        {skill.name}
      </span>
    </motion.div>
  );
};
