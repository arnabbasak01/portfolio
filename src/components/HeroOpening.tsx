import { useCallback, useEffect, useState } from 'react';
import { ChevronsRight } from 'lucide-react';
import { motion } from 'framer-motion';

const introKey = 'arnabPortfolioIntroV2';
const openingHoldMs = 3400;
const skipRushMs = 350;
const revealMs = 1950;
const scrollReleaseMs = 300;

export type OpeningPhase = 'opening' | 'skipping' | 'revealing' | 'ready';

function shouldPlayOpening() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (new URLSearchParams(window.location.search).has('intro')) return true;
  if (window.location.hash && window.location.hash !== '#home') return false;
  if (window.scrollY > 12) return false;
  try {
    return !sessionStorage.getItem(introKey);
  } catch {
    return true;
  }
}

export function useHeroOpening(reduced: boolean | null) {
  const [phase, setPhase] = useState<OpeningPhase>(() => shouldPlayOpening() ? 'opening' : 'ready');
  const [released, setReleased] = useState(false);

  useEffect(() => {
    if (reduced && phase !== 'ready') {
      setPhase('ready');
      return;
    }

    if (phase === 'ready') return;
    const delay = phase === 'opening' ? openingHoldMs : phase === 'skipping' ? skipRushMs : revealMs;
    const timer = window.setTimeout(() => setPhase(phase === 'revealing' ? 'ready' : 'revealing'), delay);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  useEffect(() => {
    if (phase !== 'revealing') return;
    const timer = window.setTimeout(() => setReleased(true), scrollReleaseMs);
    try {
      sessionStorage.setItem(introKey, '1');
    } catch {
      // The opening remains usable when session storage is unavailable.
    }
    return () => window.clearTimeout(timer);
  }, [phase]);

  const skip = useCallback(() => setPhase((current) => current === 'opening' ? 'skipping' : current), []);
  const locked = !reduced && (phase === 'opening' || phase === 'skipping' || (phase === 'revealing' && !released));
  return { phase, locked, skip };
}

export function OpeningSkip({ skip }: { skip: () => void }) {
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip();
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [skip]);

  return (
    <button className="opening-skip" type="button" aria-label="Skip intro" onClick={skip}>
      Skip <ChevronsRight size={18} aria-hidden="true" />
    </button>
  );
}

export function OpeningTraveler({ leaving }: { leaving: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      className="opening-traveler"
      initial={{ opacity: 0, y: 16 }}
      animate={leaving ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
      transition={leaving ? { duration: 1, ease: 'easeInOut' } : { duration: 0.65, delay: 0.25, ease: 'easeOut' }}
    >
      <img src="/intro-traveler.webp" width="920" height="841" alt="" fetchPriority="high" />
    </motion.div>
  );
}