import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      id="about"
      ref={ref}
      className="about section"
      style={{
        position: 'relative',
      }}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <div className="container">
        <motion.div variants={itemVariants} style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>About Me</h2>
          <div
            style={{
              width: '60px',
              height: '4px',
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              borderRadius: '2px',
            }}
          />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <motion.div variants={itemVariants}>
            <p>
              I'm a passionate full stack developer with 5+ years of experience building web applications
              that people love to use. I specialize in React, Node.js, and cloud technologies, with a strong
              focus on performance, accessibility, and user experience.
            </p>
            <p style={{ marginTop: '1rem' }}>
              When I'm not coding, you'll find me exploring new technologies, contributing to open source,
              or sharing knowledge with the developer community. I'm always eager to learn and tackle new challenges.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{
              background: 'var(--color-bg-secondary)',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h3 style={{ marginBottom: '1.5rem' }}>Key Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { label: 'Years of Experience', value: '5+' },
                { label: 'Projects Completed', value: '50+' },
                { label: 'Technologies', value: '15+' },
                { label: 'Happy Clients', value: '30+' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ color: 'var(--color-text-secondary)' }}>{stat.label}</span>
                  <span
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};
