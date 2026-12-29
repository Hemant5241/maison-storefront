import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import {
  prefersReducedMotion,
  useScrollState,
} from '../../hooks/useScrollState';
import { EDITORIAL_EASE } from '../ui/motionTokens';

export function ScrollToTop() {
  const { showScrollToTop } = useScrollState({ topButtonThreshold: 360 });
  const shouldReduceMotion = useReducedMotion();

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {showScrollToTop ? (
        <motion.button
          type="button"
          data-testid="scroll-to-top"
          aria-label="Scroll to top"
          onClick={handleClick}
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.24,
            ease: EDITORIAL_EASE,
          }}
          className="fixed bottom-5 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-alabaster text-ink shadow-(--maison-shadow-overlay) transition-colors hover:bg-ink hover:text-ivory sm:right-6"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
