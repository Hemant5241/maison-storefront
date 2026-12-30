import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { PROMO_BANNER } from '../../data/editorial';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function EditorialPromoBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-6 sm:px-6 lg:px-10"
    >
      <div
        ref={containerRef}
        className="relative overflow-hidden border border-ink bg-coral-soft/70"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative overflow-hidden lg:col-span-7">
            <motion.div style={shouldReduceMotion ? undefined : { y: imageY }}>
              <EditorialImage
                src={PROMO_BANNER.image.src}
                alt={PROMO_BANNER.image.alt}
                aspectRatio="16:9"
                className="h-full scale-[1.04]"
              />
            </motion.div>

            {/* Kinetic Atelier Stamp */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 26, repeat: Infinity, ease: 'linear' }
              }
              className="pointer-events-none absolute right-4 bottom-4 hidden h-24 w-24 items-center justify-center rounded-full border border-ink bg-butter text-center text-[9px] font-bold uppercase tracking-[0.18em] text-ink shadow-sm sm:flex"
            >
              <span className="leading-tight">
                MAISON
                <br />
                CAPSULE ’26
              </span>
            </motion.div>
          </div>

          <RevealOnScroll className="flex flex-col justify-between bg-butter-soft/85 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-ink lg:p-10">
            <div>
              <Badge variant="coral" size="sm">
                {PROMO_BANNER.eyebrow}
              </Badge>
              <h2
                id="promo-banner-heading"
                className="mt-4 font-editorial text-3xl leading-[1.06] font-medium text-ink sm:text-4xl lg:text-[2.65rem]"
              >
                {PROMO_BANNER.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {PROMO_BANNER.description}
              </p>

              <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs font-medium text-ink">
                {PROMO_BANNER.highlights.map((line) => (
                  <li key={line}>&mdash; {line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-2">
              <ButtonLink
                to={PROMO_BANNER.ctaTo}
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {PROMO_BANNER.ctaLabel}
              </ButtonLink>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
