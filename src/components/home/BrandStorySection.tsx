import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { BRAND_STORY } from '../../data/editorial';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const detailY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-story-heading"
      className="overflow-hidden border-y border-ink bg-ink text-ivory"
    >
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-16 sm:px-6 sm:py-22 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="border border-ivory/20 bg-ink p-2 sm:p-3">
                <EditorialImage
                  src={BRAND_STORY.primaryImage.src}
                  alt={BRAND_STORY.primaryImage.alt}
                  aspectRatio="4:3"
                />
              </div>
              <motion.div
                style={shouldReduceMotion ? undefined : { y: detailY }}
                className="mt-4 hidden w-60 border border-butter bg-ink p-2 shadow-(--maison-shadow-overlay) sm:block sm:ml-auto sm:-mt-16 sm:mr-6 sm:relative sm:z-10"
              >
                <EditorialImage
                  src={BRAND_STORY.secondaryImage.src}
                  alt={BRAND_STORY.secondaryImage.alt}
                  aspectRatio="4:3"
                />
              </motion.div>
            </div>
          </div>

          <RevealOnScroll className="lg:col-span-6" delay={0.08}>
            <span className="inline-block rounded-full border border-butter/60 bg-butter/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-butter">
              {BRAND_STORY.eyebrow}
            </span>

            <h2
              id="brand-story-heading"
              className="mt-5 font-editorial text-4xl leading-[1.06] font-medium text-ivory sm:text-5xl"
            >
              Crafted in sunlit rooms,{' '}
              <span className="italic font-normal text-coral">
                meant to be worn
              </span>
              —never locked away.
            </h2>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-ivory/80 sm:text-base">
              {BRAND_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-ivory/20 py-6">
              {BRAND_STORY.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-editorial text-3xl font-medium text-butter sm:text-4xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-ivory/75">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <ButtonLink
                to={BRAND_STORY.ctaTo}
                variant="secondary"
                size="md"
                className="!border-ivory !bg-ivory !text-ink hover:!bg-butter hover:!border-butter"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {BRAND_STORY.ctaLabel}
              </ButtonLink>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
