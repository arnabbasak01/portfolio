import React, { useEffect, useRef, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { HeroScene3D } from './HeroScene3D';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setMousePosition({
        x: (x / rect.width - 0.5) * 2,
        y: (y / rect.height - 0.5) * 2,
      });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => {
      setIsHovering(false);
      setMousePosition({ x: 0, y: 0 });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.section
      id="hero"
      ref={containerRef}
      className="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* 3D Scene */}
      <div
        style={{
          position: 'absolute',
          right: '-10%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '600px',
          height: '600px',
          zIndex: 1,
        }}
      >
        <Suspense fallback={null}>
          <HeroScene3D mousePosition={mousePosition} />
        </Suspense>
      </div>
      {/* Grid background */}
      <motion.div
        className="grid-background"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          opacity: 0.3,
          transform: isHovering
            ? `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`
            : 'translate(0, 0)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
      />

      {/* Gradient orbs */}
      <motion.div
        className="orb orb-1"
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          left: '10%',
          top: '20%',
          filter: 'blur(40px)',
          transform: isHovering
            ? `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`
            : 'translate(0, 0)',
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="orb orb-2"
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          right: '10%',
          bottom: '10%',
          filter: 'blur(40px)',
          transform: isHovering
            ? `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`
            : 'translate(0, 0)',
        }}
        animate={{
          x: [0, -30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Content */}
      <motion.div
        className="hero-content"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          maxWidth: '800px',
          padding: '2rem',
        }}
      >
        <motion.div variants={itemVariants}>
          <span
            style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '50px',
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'var(--color-accent)',
              marginBottom: '2rem',
            }}
          >
            👋 Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          I'm Arnab Basak
        </motion.h1>

        <motion.p
          variants={itemVariants}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            color: 'var(--color-text-secondary)',
            marginBottom: '3rem',
            lineHeight: 1.8,
          }}
        >
          Full Stack Developer passionate about building beautiful, performant applications with modern technologies
        </motion.p>

        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <MagneticButton
            label="View My Work"
            onClick={() => {
              const element = document.getElementById('projects');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            variant="primary"
          />
          <MagneticButton
            label="Get in Touch"
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            variant="secondary"
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          style={{
            marginTop: '4rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
          }}
        >
          {[
            { icon: '📧', link: 'mailto:arnab@example.com' },
            { icon: '💼', link: 'https://linkedin.com/in/arnabbasak' },
            { icon: '🐙', link: 'https://github.com/arnabbasak' },
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '1px solid var(--color-border)',
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-text-secondary)"
          strokeWidth="2"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.div>
    </motion.section>
  );
};

interface MagneticButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

const MagneticButton = ({ label, onClick, variant = 'primary' }: MagneticButtonProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = 100;
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);

    if (Math.hypot(e.clientX - centerX, e.clientY - centerY) < distance) {
      setPosition({
        x: Math.cos(angle + Math.PI) * 20,
        y: Math.sin(angle + Math.PI) * 20,
      });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={position}
      style={{
        padding: '1rem 2rem',
        fontSize: '1rem',
        fontWeight: 600,
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        background:
          variant === 'primary'
            ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
            : 'transparent',
        color: variant === 'primary' ? 'white' : 'var(--color-text)',
        border: variant === 'secondary' ? '1px solid var(--color-border)' : 'none',
        transition: 'all 0.3s ease',
      }}
      whileHover={{
        scale: 1.05,
        boxShadow:
          variant === 'primary'
            ? '0 20px 40px rgba(59, 130, 246, 0.3)'
            : 'none',
      }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
};
