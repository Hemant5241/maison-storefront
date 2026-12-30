import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_CAMPAIGN } from '../../data/editorial';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { FadeIn } from '../ui/MotionPrimitives';
import { EDITORIAL_EASE } from '../ui/motionTokens';

const PALETTE_MOODS = [
  {
    name: 'Coral',
    hex: '#E86A58',
    bgClass: 'bg-coral-soft',
    note: 'Sunlit Terracotta & Silk',
    previewImg: '/images/products/kala-ghoda-coral-tote-1.jpg',
    previewAlt: 'Kala Ghoda Coral Tote',
    to: '/shop?color=Coral',
  },
  {
    name: 'Cobalt',
    hex: '#2248B8',
    bgClass: 'bg-cobalt-soft',
    note: 'Monsoon Indigo & Glaze',
    previewImg: '/images/products/cobalt-glazed-amphora-vase-1.jpg',
    previewAlt: 'Cobalt Glazed Amphora Vase',
    to: '/shop?color=Cobalt',
  },
  {
    name: 'Lavender',
    hex: '#A992D8',
    bgClass: 'bg-lavender-soft',
    note: 'Wisteria Mulberry Drape',
    previewImg: '/images/products/atelier-lavender-silk-trench-1.jpg',
    previewAlt: 'Atelier Lavender Silk Trench',
    to: '/shop?color=Lavender',
  },
  {
    name: 'Butter',
    hex: '#F4D35E',
    bgClass: 'bg-butter-soft',
    note: 'Golden Beeswax & Crepe',
    previewImg: '/images/products/sunlit-butter-silk-shirt-1.jpg',
    previewAlt: 'Sunlit Butter Silk Shirt',
    to: '/shop?color=Butter',
  },
] as const;

const TICKER_ITEMS = [
  'RESORT & ATELIER EDIT ’26',
  'MUMBAI KALA GHODA',
  'NEW DELHI MEHRAULI',
  '16-MOMME MULBERRY SILK',
  '18K BRUSHED VERMEIL',
  'WHEEL-THROWN STONEWARE',
  'COMPLIMENTARY DELIVERY ABOVE ₹5,000',
];

export function HeroCampaign() {
  const [activeMoodIndex, setActiveMoodIndex] = useState(0);
  const [tickerRunning, setTickerRunning] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mainParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const insetParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const activeMood = PALETTE_MOODS[activeMoodIndex] ?? PALETTE_MOODS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-ivory"
    >
      {/* Dynamic asymmetric color block anchored behind the right canvas */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 hidden h-full w-[42%] transition-colors duration-500 lg:block ${activeMood.bgClass}`}
      />

      <div className="relative mx-auto max-w-[var(--maison-container-max)] px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-10 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Typography & Interactive Mood Column */}
          <div className="relative z-10 lg:col-span-6">
            <FadeIn delay={0.03} y={10}>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                <span className="inline-block h-2 w-2 rounded-full bg-coral" />
                <span>№ 01 &mdash; {HERO_CAMPAIGN.eyebrow}</span>
                <span className="hidden sm:inline">&middot; Mumbai &amp; New Delhi</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} y={16}>
              <h1
                id="hero-heading"
                className="mt-5 font-editorial text-[3.1rem] leading-[0.95] font-medium tracking-[-0.025em] text-ink sm:text-[4.5rem] lg:text-[5.25rem] xl:text-[5.75rem]"
              >
                Luxury,{' '}
                <span className="block italic font-normal text-cobalt">
                  with a little
                </span>
                <span className="block">more life.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.14} y={14}>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
                {HERO_CAMPAIGN.subheadline}
              </p>
            </FadeIn>

            <FadeIn delay={0.2} y={14}>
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

            {/* Interactive Atelier Color Story Selector */}
            <FadeIn delay={0.26} y={12}>
              <div className="mt-9 border-t border-border pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                    Interactive Palette &middot; {activeMood.note}
                  </span>
                  <Link
                    to={activeMood.to}
                    className="inline-flex items-center gap-1 text-xs font-medium text-cobalt underline-offset-4 hover:underline"
                  >
                    Shop {activeMood.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {PALETTE_MOODS.map((mood, idx) => {
                    const isActive = idx === activeMoodIndex;
                    return (
                      <button
                        key={mood.name}
                        type="button"
                        onClick={() => setActiveMoodIndex(idx)}
                        aria-pressed={isActive}
                        className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-ink bg-ink text-ivory'
                            : 'border-border bg-alabaster text-ink hover:border-ink/50'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/20"
                          style={{ backgroundColor: mood.hex }}
                        />
                        <span>{mood.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Wild Asymmetric Dual-Layer Editorial Photography Column */}
          <div className="relative lg:col-span-6">
            <FadeIn delay={0.1} y={18}>
              <div className="relative">
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: mainParallaxY }}
                  className="relative overflow-hidden border border-ink/15 bg-alabaster shadow-(--maison-shadow-overlay)"
                >
                  <EditorialImage
                    src={HERO_CAMPAIGN.image.src}
                    alt={HERO_CAMPAIGN.image.alt}
                    aspectRatio="4:3"
                    loading="eager"
                    fetchPriority="high"
                    objectPosition="top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />

                  {/* Architectural corner editorial index */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-alabaster/95 px-4 py-3 lg:pl-40">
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
                </motion.div>

                {/* Overlapping kinetic mood cutout preview on desktop */}
                <motion.div
                  key={activeMood.name}
                  initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 10, scale: shouldReduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  style={shouldReduceMotion ? undefined : { y: insetParallaxY }}
                  className="mt-4 hidden border border-ink bg-alabaster p-2 shadow-(--maison-shadow-overlay) sm:block lg:absolute lg:-bottom-6 lg:-left-8 lg:mt-0 lg:w-40"
                >
                  <Link to={activeMood.to} className="group block">
                    <EditorialImage
                      src={activeMood.previewImg}
                      alt={activeMood.previewAlt}
                      aspectRatio="3:4"
                      loading="eager"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                      <span>{activeMood.name} Study</span>
                      <ArrowUpRight className="h-3 w-3 text-cobalt" aria-hidden="true" />
                    </div>
                  </Link>
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Kinetic Runway Ticker Strip with WCAG Pause/Play control */}
      <div className="relative flex items-center border-t border-ink bg-ink text-ivory">
        <div className="min-w-0 flex-1 overflow-hidden py-2.5">
          <div
            className="maison-marquee-track text-[11px] font-medium uppercase tracking-[0.22em]"
            data-running={tickerRunning ? 'true' : 'false'}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 || undefined}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {TICKER_ITEMS.map((item, i) => (
                  <span key={`${dup}-${i}`} className="inline-flex items-center gap-8">
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-butter" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setTickerRunning((prev) => !prev)}
          aria-label={tickerRunning ? 'Pause runway ticker' : 'Play runway ticker'}
          className="flex h-full shrink-0 cursor-pointer items-center gap-1.5 border-l border-ivory/20 bg-ink px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/85 transition-colors hover:bg-ivory/10 hover:text-ivory"
        >
          {tickerRunning ? (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Play</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
