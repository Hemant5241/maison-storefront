import { ArrowRight } from 'lucide-react';
import { BRAND_STORY } from '../../data/editorial';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="border-y border-border bg-lavender-soft/45"
    >
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-18 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealOnScroll className="lg:col-span-6">
            <div className="relative">
              <div className="border border-border bg-alabaster p-2 sm:p-3">
                <EditorialImage
                  src={BRAND_STORY.primaryImage.src}
                  alt={BRAND_STORY.primaryImage.alt}
                  aspectRatio="4:3"
                />
              </div>
              <div className="mt-4 hidden w-56 border border-border bg-alabaster p-2 shadow-(--maison-shadow-subtle) sm:block sm:ml-auto sm:-mt-16 sm:mr-6 sm:relative sm:z-10">
                <EditorialImage
                  src={BRAND_STORY.secondaryImage.src}
                  alt={BRAND_STORY.secondaryImage.alt}
                  aspectRatio="4:3"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="lg:col-span-6" delay={0.08}>
            <Badge variant="lavender" size="sm">
              {BRAND_STORY.eyebrow}
            </Badge>
            <h2
              id="brand-story-heading"
              className="mt-4 font-editorial text-3xl leading-tight font-medium text-ink sm:text-4xl lg:text-[2.65rem]"
            >
              {BRAND_STORY.title}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {BRAND_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-border py-5">
              {BRAND_STORY.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-ink-muted">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <ButtonLink
                to={BRAND_STORY.ctaTo}
                variant="primary"
                size="md"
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
