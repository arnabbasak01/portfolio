import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  company: string;
  description: string;
  position: 'left' | 'right';
}

const events: TimelineEvent[] = [
  {
    id: '1',
    year: 2019,
    title: 'Started as Jr. Developer',
    company: 'Tech Startup Co.',
    description: 'Began career building web applications with React and Node.js',
    position: 'left',
  },
  {
    id: '2',
    year: 2020,
    title: 'Senior Developer',
    company: 'Digital Agency Inc.',
    description: 'Led frontend team and mentored junior developers on best practices',
    position: 'right',
  },
  {
    id: '3',
    year: 2021,
    title: 'Full Stack Lead',
    company: 'Growth Tech Labs',
    description: 'Architected and deployed scalable microservices on AWS',
    position: 'left',
  },
  {
    id: '4',
    year: 2022,
    title: 'Technical Director',
    company: 'Innovation Studios',
    description: 'Directed technical strategy and managed cross-functional teams',
    position: 'right',
  },
  {
    id: '5',
    year: 2023,
    title: 'Principal Engineer',
    company: 'Cloud Solutions Ltd.',
    description: 'Designed system architecture for high-traffic applications',
    position: 'left',
  },
  {
    id: '6',
    year: 2024,
    title: 'Freelance Consultant',
    company: 'Independent',
    description: 'Consulting with startups and enterprises on technical architecture',
    position: 'right',
  },
];

export const Timeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  useEffect(() => {
    if (!isInView) return;

    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const sectionTop = ref.current.offsetTop;
      const sectionHeight = ref.current.offsetHeight;
      const windowHeight = window.innerHeight;

      const elementTop = sectionTop + rect.height / 2;
      const scrollTop = window.scrollY + windowHeight / 2;

      let progress = (scrollTop - elementTop + windowHeight / 2) / sectionHeight;
      progress = Math.max(0, Math.min(1, progress));

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isInView]);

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
      id="timeline"
      ref={ref}
      className="timeline section"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container">
        <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Experience</h2>
          <div
            style={{
              width: '60px',
              height: '4px',
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              borderRadius: '2px',
            }}
          />
        </motion.div>

        <div
          style={{
            position: 'relative',
            padding: '2rem 0',
          }}
        >
          {/* Timeline line */}
          <motion.div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'var(--color-border)',
              transform: 'translateX(-50%)',
              transformOrigin: 'top',
              scaleY: scrollProgress,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 30 }}
          />

          {/* Timeline events */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {events.map((event, index) => (
              <TimelineItem
                key={event.id}
                event={event}
                index={index}
                isInView={isInView}
                scrollProgress={scrollProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
  isInView: boolean;
  scrollProgress: number;
}

const TimelineItem = ({ event, index, isInView, scrollProgress }: TimelineItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isItemInView, setIsItemInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsItemInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  const isLeft = event.position === 'left';

  const itemVariants = {
    hidden: { opacity: 0, x: isLeft ? -40 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      ref={itemRef}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={itemVariants}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 60px 1fr',
        gap: '2rem',
        alignItems: 'center',
      }}
    >
      {/* Left content (for left items) */}
      {isLeft ? (
        <TimelineCard event={event} isItemInView={isItemInView} />
      ) : (
        <div />
      )}

      {/* Center node */}
      <motion.div
        animate={{
          scale: isItemInView ? 1 : 0.5,
          opacity: isItemInView ? 1 : 0.5,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: '3px solid var(--color-accent)',
          background: 'var(--color-bg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          fontWeight: 700,
          fontSize: '1.1rem',
          color: 'var(--color-accent)',
        }}
      >
        {event.year}
      </motion.div>

      {/* Right content (for right items) */}
      {!isLeft ? (
        <TimelineCard event={event} isItemInView={isItemInView} />
      ) : (
        <div />
      )}
    </motion.div>
  );
};

interface TimelineCardProps {
  event: TimelineEvent;
  isItemInView: boolean;
}

const TimelineCard = ({ event, isItemInView }: TimelineCardProps) => {
  return (
    <motion.div
      animate={{
        y: isItemInView ? 0 : 20,
        opacity: isItemInView ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px solid var(--color-border)',
        background: 'var(--color-bg-secondary)',
      }}
    >
      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{event.title}</h3>
      <p
        style={{
          margin: '0 0 1rem 0',
          fontSize: '0.9rem',
          color: 'var(--color-accent)',
          fontWeight: 500,
        }}
      >
        {event.company}
      </p>
      <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
        {event.description}
      </p>
    </motion.div>
  );
};
