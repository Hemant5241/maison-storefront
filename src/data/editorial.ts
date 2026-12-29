export const HERO_CAMPAIGN = {
  eyebrow: 'Resort & Atelier Edit ’26',
  headline: 'Luxury, with a little more life.',
  subheadline:
    'Sunlit silhouettes in cobalt silk, coral leather, brushed 18k vermeil, and wheel-thrown stoneware—crafted in small batches across Mumbai and New Delhi.',
  primaryCta: {
    label: 'Explore the Collection',
    to: '/shop',
  },
  secondaryCta: {
    label: 'New Arrivals',
    to: '/shop?sort=newest',
  },
  image: {
    src: '/images/hero/hero-campaign.jpg',
    alt: 'MAISON model wearing a tailored cobalt blue silk blazer with a coral silk scarf and gold drop earrings in sunlit studio',
  },
  captionTitle: 'The Cobalt & Coral Study',
  captionMeta: 'Juhu Tailored Blazer · Malabar Silk · Kala Filigree',
};

export const PROMO_BANNER = {
  eyebrow: 'The Joyful Object Capsule',
  title: 'Color that lives effortlessly with you.',
  description:
    'From butter-yellow Mulberry foulards to speckled cobalt catchalls and tactile coral leather, every MAISON piece brings warmth to daily rituals.',
  ctaLabel: 'Shop Featured Edit',
  ctaTo: '/shop?sort=featured',
  highlights: [
    'Complimentary delivery across India above ₹5,000',
    'Limited seasonal dye lots in natural silk, flax & stoneware',
  ],
  image: {
    src: '/images/editorial/promo-banner.jpg',
    alt: 'Cobalt ceramic vessel, butter yellow silk scarf, coral leather cardholder, and sculptural gold ring on sunlit linen',
  },
};

export const BRAND_STORY = {
  eyebrow: 'Our Atelier Philosophy',
  title: 'Crafted in sunlit rooms, meant to be worn—never locked away.',
  paragraphs: [
    'Founded between Kala Ghoda in Mumbai and Mehrauli in New Delhi, MAISON reimagines modern Indian luxury through vivid Mediterranean-meets-monsoon color and tactile natural materials.',
    'We partner directly with handloom weavers, third-generation ceramicists, and ethical leather workshops so every stitch, glaze, and hammered bezel carries human warmth.',
  ],
  stats: [
    { value: '100%', label: 'Natural Silk, Linen & Calfskin' },
    { value: '24', label: 'Small-Batch Atelier Pieces' },
    { value: '2', label: 'Studios in Mumbai & Delhi' },
  ],
  ctaLabel: 'Read the MAISON Story',
  ctaTo: '/about',
  primaryImage: {
    src: '/images/editorial/atelier-story.jpg',
    alt: 'Sunlit MAISON fashion atelier in Mumbai with bolts of coral, lavender, cobalt, and butter-yellow silk and linen',
  },
  secondaryImage: {
    src: '/images/editorial/craft-detail.jpg',
    alt: 'Close view of draped colorful natural linen and silk bolts on the atelier tailoring table',
  },
};
