import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, type MouseEvent, type RefObject } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import {
  MEGA_MENU_CATEGORIES,
  MEGA_MENU_HIGHLIGHTS,
} from '../../data/navigation';
import { Badge } from '../ui/Badge';
import { EDITORIAL_EASE } from '../ui/motionTokens';

export interface MegaMenuProps {
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const ACCENT_BAR_CLASSES = {
  coral: 'bg-coral',
  cobalt: 'bg-cobalt',
  lavender: 'bg-lavender',
  butter: 'bg-butter',
} as const;

export function MegaMenu({ triggerRef }: MegaMenuProps) {
  const { isMegaMenuOpen, setMegaMenuOpen } = useUI();
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isMegaMenuOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }
      if (
        menuRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      setMegaMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMegaMenuOpen(false);
        if (triggerRef.current?.isConnected) {
          triggerRef.current.focus({ preventScroll: true });
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMegaMenuOpen, setMegaMenuOpen, triggerRef]);

  const closeMenu = () => {
    setMegaMenuOpen(false);
  };

  const handleLinkClick =
    (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      navigate(to, { flushSync: true });
      setMegaMenuOpen(false);
    };

  return (
    <AnimatePresence>
      {isMegaMenuOpen ? (
        <motion.div
          ref={menuRef}
          id="maison-mega-menu"
          data-testid="mega-menu"
          aria-label="Shop categories and highlights"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.24,
            ease: EDITORIAL_EASE,
          }}
          className="absolute inset-x-0 top-full z-40 hidden border-b border-border bg-alabaster shadow-(--maison-shadow-overlay) lg:block"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-12 gap-8 px-6 py-8 lg:px-10">
            <div className="col-span-8 grid grid-cols-4 gap-6">
              {MEGA_MENU_CATEGORIES.map((category) => (
                <div key={category.slug} className="min-w-0">
                  <div
                    className={`mb-3 h-0.5 w-10 ${ACCENT_BAR_CLASSES[category.accent]}`}
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-2">
                    <Link
                      to={category.to}
                      onClick={handleLinkClick(category.to)}
                      className="font-editorial text-xl font-medium text-ink transition-colors hover:text-cobalt"
                    >
                      {category.label}
                    </Link>
                  </div>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                    {category.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {category.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-border/70 pt-3">
                    {category.subLinks.map((subLink) => (
                      <li key={subLink.to}>
                        <Link
                          to={subLink.to}
                          onClick={handleLinkClick(subLink.to)}
                          className="inline-flex items-center text-xs text-ink transition-colors hover:text-cobalt"
                        >
                          {subLink.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-4 flex flex-col justify-between gap-4 border-l border-border pl-8">
              <div className="space-y-4">
                {MEGA_MENU_HIGHLIGHTS.map((highlight, index) => (
                  <Link
                    key={highlight.to}
                    to={highlight.to}
                    onClick={handleLinkClick(highlight.to)}
                    className="group block border border-border bg-ivory p-4 transition-colors hover:border-ink"
                  >
                    <Badge
                      variant={index === 0 ? 'coral' : 'lavender'}
                      size="sm"
                    >
                      {highlight.eyebrow}
                    </Badge>
                    <h3 className="mt-2.5 font-editorial text-lg font-medium text-ink transition-colors group-hover:text-cobalt">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {highlight.description}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-ink group-hover:text-cobalt">
                      {highlight.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <Link
                  to="/shop"
                  onClick={handleLinkClick('/shop')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
                >
                  Shop All Pieces
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="text-xs text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
