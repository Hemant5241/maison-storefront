import { ArrowRight } from 'lucide-react';
import { PROMO_BANNER } from '../../data/editorial';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function EditorialPromoBanner() {
  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-6 sm:px-6 lg:px-10"
    >
      <RevealOnScroll className="overflow-hidden border border-border bg-butter-soft/65">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EditorialImage
              src={PROMO_BANNER.image.src}
              alt={PROMO_BANNER.image.alt}
              aspectRatio="16:9"
              className="h-full"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <Badge variant="butter" size="sm">
                {PROMO_BANNER.eyebrow}
              </Badge>
              <h2
                id="promo-banner-heading"
                className="mt-4 font-editorial text-3xl leading-tight font-medium text-ink sm:text-4xl"
              >
                {PROMO_BANNER.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {PROMO_BANNER.description}
              </p>

              <ul className="mt-5 space-y-1.5 text-xs font-medium text-ink">
                {PROMO_BANNER.highlights.map((line) => (
                  <li key={line}>&mdash; {line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <ButtonLink
                to={PROMO_BANNER.ctaTo}
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {PROMO_BANNER.ctaLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
