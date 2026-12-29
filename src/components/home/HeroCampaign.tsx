import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_CAMPAIGN } from '../../data/editorial';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { FadeIn } from '../ui/MotionPrimitives';

export function HeroCampaign() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-ivory"
    >
      {/* Subtle architectural color accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-full bg-butter-soft/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 -translate-x-1/3 translate-y-1/3 rounded-full bg-coral-soft/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-[var(--maison-container-max)] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <FadeIn delay={0.04} y={12}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="coral">{HERO_CAMPAIGN.eyebrow}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                  <Sparkles className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                  Mumbai &amp; New Delhi
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} y={16}>
              <h1
                id="hero-heading"
                className="mt-5 font-editorial text-4xl leading-[1.03] font-medium tracking-[-0.015em] text-ink sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
              >
                {HERO_CAMPAIGN.headline}
              </h1>
            </FadeIn>

            <FadeIn delay={0.16} y={16}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {HERO_CAMPAIGN.subheadline}
              </p>
            </FadeIn>

            <FadeIn delay={0.22} y={16}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink
                  to={HERO_CAMPAIGN.primaryCta.to}
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  {HERO_CAMPAIGN.primaryCta.label}
                </ButtonLink>
                <ButtonLink
                  to={HERO_CAMPAIGN.secondaryCta.to}
                  variant="outline"
                  size="lg"
                >
                  {HERO_CAMPAIGN.secondaryCta.label}
                </ButtonLink>
              </div>
            </FadeIn>

            {/* Palette swatch bar */}
            <FadeIn delay={0.28} y={12}>
              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-border pt-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  Atelier Palette
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { name: 'Coral', hex: '#E86A58', to: '/shop?color=Coral' },
                    { name: 'Cobalt', hex: '#2248B8', to: '/shop?color=Cobalt' },
                    { name: 'Lavender', hex: '#A992D8', to: '/shop?color=Lavender' },
                    { name: 'Butter', hex: '#F4D35E', to: '/shop?color=Butter' },
                  ].map((swatch) => (
                    <ButtonLink
                      key={swatch.name}
                      to={swatch.to}
                      variant="ghost"
                      size="sm"
                      className="!min-h-8 !px-2.5 !py-1 border border-border/80 bg-alabaster text-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="mr-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-ink/20 align-middle"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </ButtonLink>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Asymmetric Hero Photography Column */}
          <div className="lg:col-span-6">
            <FadeIn delay={0.12} y={18}>
              <div className="relative">
                <div className="border border-border bg-alabaster p-2 sm:p-3 shadow-(--maison-shadow-subtle)">
                  <EditorialImage
                    src={HERO_CAMPAIGN.image.src}
                    alt={HERO_CAMPAIGN.image.alt}
                    aspectRatio="4:3"
                    loading="eager"
                    fetchPriority="high"
                    objectPosition="top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                {/* Editorial look note */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-border bg-alabaster px-4 py-3 sm:mt-4">
                  <div>
                    <p className="font-editorial text-lg font-medium text-ink">
                      {HERO_CAMPAIGN.captionTitle}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {HERO_CAMPAIGN.captionMeta}
                    </p>
                  </div>
                  <ButtonLink
                    to="/product/juhu-cobalt-tailored-blazer"
                    variant="cobalt"
                    size="sm"
                  >
                    Shop Look
                  </ButtonLink>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
