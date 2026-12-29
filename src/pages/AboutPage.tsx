import {
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Package,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ButtonLink } from '../components/ui/Button';
import {
  FadeIn,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from '../components/ui/MotionPrimitives';
import { formatInr } from '../utils/currency';

const ANCHOR_NAV = [
  { label: 'Brand Story', href: '#story' },
  { label: 'Shipping', href: '#shipping' },
  { label: 'Returns', href: '#returns' },
  { label: 'Object Care', href: '#care' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Ateliers & Contact', href: '#contact' },
  { label: 'Social', href: '#social' },
];

const ATELIER_PILLARS = [
  {
    eyebrow: '01 · Color Architecture',
    title: 'Joyful Pigment, Grounded Tailoring',
    description:
      'We pair sun-warmed ivory tailoring with deliberate gestures of coral, lavender, cobalt, and butter yellow—bringing vibrancy back into permanent wardrobes.',
    badgeVariant: 'coral' as const,
  },
  {
    eyebrow: '02 · Provenance',
    title: 'Small-Batch Indian & European Craft',
    description:
      'From hand-rolled Mulberry silk in Bengaluru to lost-wax cast 18k vermeil in Jaipur and vegetable-tanned hides, every run is numbered and traceable.',
    badgeVariant: 'cobalt' as const,
  },
  {
    eyebrow: '03 · Longevity',
    title: 'Objects Made to Age With Grace',
    description:
      'Natural patinas, repairable hardware, and breathable natural fibers replace seasonal disposability with heirloom permanence.',
    badgeVariant: 'lavender' as const,
  },
];

const CARE_GUIDES = [
  {
    title: 'Silk & Fine Linen Clothing',
    accent: 'bg-cobalt',
    tips: [
      'Steam lightly inside-out rather than pressing directly with dry heat.',
      'Dry clean pure Mulberry silk; hand-wash pure linen in cool water with pH-neutral soap.',
      'Store tailored coats on wide cedar hangers away from direct sunlight.',
    ],
  },
  {
    title: '18k Vermeil & Brass Jewellery',
    accent: 'bg-lavender',
    tips: [
      'Apply fragrance and lotions before putting on vermeil rings, cuffs, or pearl drops.',
      'Wipe gently with the enclosed micro-suede cloth after wear to preserve lustre.',
      'Store each piece individually inside its lined MAISON pouch.',
    ],
  },
  {
    title: 'Vegetable-Tanned Leather',
    accent: 'bg-coral',
    tips: [
      'Condition every 4–6 months with a colourless natural beeswax balm.',
      'Keep stuffed with acid-free tissue inside its cotton dust bag when resting.',
      'Blot moisture immediately with a soft dry cloth without rubbing.',
    ],
  },
  {
    title: 'Stoneware & Home Objects',
    accent: 'bg-butter',
    tips: [
      'Hand-wash wheel-thrown stoneware with warm water and mild soap; avoid thermal shock.',
      'Trim botanical candle wicks to 5mm prior to each lighting for an even pool.',
      'Air-dry dyed table linens in shade to keep mineral pigments luminous.',
    ],
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-shipping-threshold',
    question: 'When do orders qualify for complimentary shipping?',
    answer: `Standard tracked delivery across India is complimentary on orders of ${formatInr(5000)} and above. Orders below ${formatInr(5000)} carry a flat ${formatInr(250)} standard courier fee. Express air courier is available for ${formatInr(650)}, and Mumbai or New Delhi Atelier Pickup is always complimentary.`,
  },
  {
    id: 'faq-atelier-pickup',
    question: 'How does Mumbai & New Delhi Atelier Pickup work?',
    answer:
      'Select Atelier Pickup at checkout for complimentary collection at our Kala Ghoda (Mumbai) or Mehrauli (New Delhi) studios. Orders are typically ready within 24 hours, with complimentary garment steaming and gift wrapping included.',
  },
  {
    id: 'faq-returns',
    question: 'What is your return and size exchange window?',
    answer:
      'Unworn garments, accessories, and boxed home objects with original tags attached may be exchanged or returned within 14 days of delivery. Pierced earrings and bespoke monograms are final sale for hygiene and craft reasons.',
  },
  {
    id: 'faq-demo-storefront',
    question: 'Is this storefront a live payment checkout?',
    answer:
      'No—this MAISON experience is a complete interactive frontend showcase. Orders placed during checkout create a local demo confirmation without collecting payment card details or charging any account.',
  },
];

export function AboutPage() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="bg-ivory">
      <section
        id="story"
        className="scroll-mt-24 border-b border-border sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'About MAISON' }]}
          />

          <FadeIn className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <Badge variant="coral" size="md">
                The Atelier
              </Badge>
              <h1 className="mt-4 font-editorial text-4xl font-normal leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Luxury, with a little more life.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Founded between Mumbai and New Delhi, MAISON is a contemporary
                fashion and lifestyle house built on a quiet rebellion: refined
                luxury does not need to be monochrome or austere. We design
                tactile clothing, architectural leather, sculptural jewellery,
                and soulful objects meant to be worn, held, and lived with daily.
              </p>
            </div>

            <div className="min-w-0 border border-border bg-alabaster p-6 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Quick Directory
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {ANCHOR_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-border bg-ivory px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-cream"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ATELIER_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="border border-border bg-alabaster p-6 sm:p-7"
              >
                <Badge variant={pillar.badgeVariant} size="sm">
                  {pillar.eyebrow}
                </Badge>
                <h2 className="mt-4 font-editorial text-2xl font-medium text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section
        id="shipping"
        className="scroll-mt-24 border-b border-border bg-cream/45 sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll>
            <div className="flex items-center gap-2.5">
              <Package className="h-5 w-5 text-cobalt" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Client Service
              </span>
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-normal text-ink sm:text-4xl">
              Shipping &amp; Atelier Delivery
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Every MAISON piece is inspected, wrapped in acid-free archival
              tissue, and dispatched in plastic-free linen-textured packaging.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="border border-border bg-alabaster p-6">
                <Badge variant="cobalt" size="sm">
                  Standard Courier
                </Badge>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-ink">
                  Complimentary over {formatInr(5000)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Orders of {formatInr(5000)} or more ship free across India in
                  3–5 business days. Orders under {formatInr(5000)} ship for a
                  flat {formatInr(250)} fee.
                </p>
              </div>

              <div className="border border-border bg-alabaster p-6">
                <Badge variant="coral" size="sm">
                  Express Air
                </Badge>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-ink">
                  Flat {formatInr(650)} Priority
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Priority insured air dispatch arriving in 1–2 business days
                  across metro cities with live courier tracking.
                </p>
              </div>

              <div className="border border-border bg-alabaster p-6">
                <Badge variant="butter" size="sm">
                  Atelier Pickup
                </Badge>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-ink">
                  Complimentary ({formatInr(0)})
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Collect directly from our Mumbai (Kala Ghoda) or New Delhi
                  (Mehrauli) studios with complimentary fitting adjustments.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="returns"
        className="scroll-mt-24 border-b border-border sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <RefreshCw className="h-5 w-5 text-coral" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  14-Day Policy
                </span>
              </div>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-ink sm:text-4xl">
                Returns &amp; Exchanges
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                We want every silhouette and object to belong naturally in your
                life. Unused items in original condition with tags and dust bags
                intact may be returned or exchanged for another size within 14
                days of delivery.
              </p>
            </div>

            <div className="min-w-0 border border-border bg-alabaster p-6 lg:col-span-5">
              <h3 className="font-editorial text-xl font-medium text-ink">
                How to Initiate an Exchange
              </h3>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-ink-muted">
                <li>
                  Note your order reference (e.g.,{' '}
                  <span className="font-medium text-ink">MSN-...</span>) from
                  your confirmation screen.
                </li>
                <li>
                  Write to our concierge team or bring the piece to our Mumbai
                  or New Delhi studio.
                </li>
                <li>
                  Complimentary reverse pickup is scheduled within 48 hours for
                  eligible domestic orders.
                </li>
              </ol>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="care"
        className="scroll-mt-24 border-b border-border bg-cream/45 sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-lavender" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Atelier Archive Care
              </span>
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-normal text-ink sm:text-4xl">
              Garment &amp; Object Care
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CARE_GUIDES.map((guide) => (
                <div
                  key={guide.title}
                  className="border border-border bg-alabaster p-6"
                >
                  <div
                    className={`mb-3 h-0.5 w-10 ${guide.accent}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-editorial text-2xl font-medium text-ink">
                    {guide.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                    {guide.tips.map((tip) => (
                      <li key={tip} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/50"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 border-b border-border sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-normal text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-7 divide-y divide-border border-y border-border">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenFaqId(isOpen ? '' : item.id)
                        }
                        className="flex w-full items-center justify-between gap-4 py-4 text-left font-editorial text-xl font-medium text-ink transition-colors hover:text-cobalt sm:text-2xl"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-cobalt' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-5 text-sm leading-relaxed text-ink-muted"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 border-b border-border bg-cream/45 sm:scroll-mt-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Ateliers &amp; Concierge
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-normal text-ink sm:text-4xl">
              Visit or Write to Us
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-border bg-alabaster p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
                  <span>Mumbai Flagship</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  14 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-ink-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tue–Sun &middot; 11:00 AM – 7:30 PM</span>
                </p>
              </div>

              <div className="border border-border bg-alabaster p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  <MapPin className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  <span>New Delhi Atelier</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Ambawatta One Courtyard, Mehrauli, New Delhi 110030
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-ink-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tue–Sun &middot; 11:00 AM – 7:30 PM</span>
                </p>
              </div>

              <div className="border border-border bg-alabaster p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  <Mail className="h-4 w-4 text-lavender" aria-hidden="true" />
                  <span>Client Concierge</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Private styling, gift sourcing, and order enquiries answered
                  within one business day.
                </p>
                <a
                  href="mailto:concierge@maison-atelier.example"
                  className="mt-3 inline-block break-words text-sm font-medium text-cobalt underline underline-offset-4 hover:text-ink"
                >
                  concierge@maison-atelier.example
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section id="social" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10">
          <RevealOnScroll className="flex flex-col justify-between gap-6 border border-border bg-alabaster p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="min-w-0 max-w-xl">
              <Badge variant="lavender" size="sm">
                Community &amp; Archive
              </Badge>
              <h2 className="mt-3 font-editorial text-3xl font-normal text-ink">
                Follow the Atelier Dispatches
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Behind-the-scenes loom notes, studio colour studies, and
                seasonal lookbooks across our channels.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-cobalt"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.pinterest.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-cobalt"
                >
                  <span>Pinterest</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  to="/shop?sort=newest"
                  className="inline-flex items-center gap-1.5 text-cobalt hover:underline"
                >
                  <span>View Seasonal New Arrivals</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/shop" variant="primary" size="md">
                Explore Collection
              </ButtonLink>
              <ButtonLink to="/" variant="outline" size="md">
                Back to Homepage
              </ButtonLink>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
