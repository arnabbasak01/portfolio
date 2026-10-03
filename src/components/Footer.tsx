import React from 'react';
import { motion } from 'framer-motion';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.footer
      className="footer"
      style={{
        background: 'var(--color-bg-secondary)',
        borderTop: '1px solid var(--color-border)',
        padding: '3rem 2rem',
      }}
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
    >
      <div className="container">
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem',
          }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Arnab Basak</h4>
            <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              Full Stack Developer passionate about building beautiful and performant applications.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Quick Links</h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              {['Home', 'About', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: 'var(--color-text-secondary)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--color-accent)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Follow Me</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { icon: '🐙', link: 'https://github.com/arnabbasak', label: 'GitHub' },
                { icon: '💼', link: 'https://linkedin.com/in/arnabbasak', label: 'LinkedIn' },
                { icon: '🐦', link: 'https://twitter.com/arnabbasak', label: 'Twitter' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    border: '1px solid var(--color-border)',
                    fontSize: '1.2rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid var(--color-border)',
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: '0.9rem',
          }}
        >
          <p style={{ margin: 0 }}>
            © {currentYear} Arnab Basak. All rights reserved. Built with React, TypeScript, and Framer Motion.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};
