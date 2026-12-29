import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import type { ToastTone } from '../../types';
import { EDITORIAL_EASE } from './motionTokens';

const TONE_ACCENTS: Record<
  ToastTone,
  { borderClass: string; iconColorClass: string; Icon: typeof Info }
> = {
  neutral: {
    borderClass: 'border-l-ink',
    iconColorClass: 'text-ink',
    Icon: Info,
  },
  success: {
    borderClass: 'border-l-success',
    iconColorClass: 'text-success',
    Icon: CheckCircle2,
  },
  warning: {
    borderClass: 'border-l-warning',
    iconColorClass: 'text-warning',
    Icon: AlertCircle,
  },
  error: {
    borderClass: 'border-l-error',
    iconColorClass: 'text-error',
    Icon: AlertCircle,
  },
};

export function Toast() {
  const { toast, dismissToast } = useUI();
  const shouldReduceMotion = useReducedMotion();

  const tone: ToastTone = toast?.tone ?? 'neutral';
  const toneStyle = TONE_ACCENTS[tone];
  const ToneIcon = toneStyle.Icon;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-20 left-4 right-4 z-50 flex justify-center sm:left-auto sm:right-6 sm:justify-end"
    >
      <AnimatePresence mode="wait">
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.24,
              ease: EDITORIAL_EASE,
            }}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 border border-border border-l-4 bg-alabaster px-4 py-3 text-sm text-ink shadow-(--maison-shadow-overlay) ${toneStyle.borderClass}`}
          >
            <ToneIcon
              className={`mt-0.5 h-4 w-4 shrink-0 ${toneStyle.iconColorClass}`}
              aria-hidden="true"
            />
            <p className="min-w-0 flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
