import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const inkEase = [0.22, 1, 0.36, 1] as const;

export function InkReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const window = useRef<HTMLSpanElement>(null);
  const inView = useInView(window, { once: true, amount: 0.25 });
  const reduced = useReducedMotion();
  const visible = reduced || inView;

  return (
    <span ref={window} className="ink-reveal">
      <motion.span
        initial={reduced ? false : { y: '102%', opacity: 0 }}
        animate={visible ? { y: '0%', opacity: 1 } : undefined}
        transition={{ duration: reduced ? 0 : 0.82, delay: reduced ? 0 : delay, ease: inkEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}