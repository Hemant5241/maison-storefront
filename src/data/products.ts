import type { CategorySlug, Product } from '../types';

export const PRODUCTS: Product[] = [
  // =========================================================================
  // ACCESSORIES (6)
  // =========================================================================
  {
    id: 'acc-01',
    slug: 'kala-ghoda-coral-tote',
    name: 'Kala Ghoda Coral Tote',
    shortDescription:
      'Architectural pebbled calfskin day tote with brushed brass hardware.',
    description:
      'Hand-stitched in full-grain pebbled calfskin in our signature warm coral hue, the Kala Ghoda Tote balances crisp architectural gussets with a supple suede-lined interior and detachable shoulder strap.',
    details: [
      '100% full-grain pebbled calfskin leather',
      'Brushed solid brass D-rings and collar studs',
      'Fits a 14-inch laptop plus daily essentials',
      'Dimensions: 34 cm × 26 cm × 13 cm',
    ],
    priceInr: 18500,
    images: [
      {
        src: '/images/products/kala-ghoda-coral-tote-1.jpg',
        alt: 'Kala Ghoda Coral Tote in pebbled calfskin on plaster pedestal',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/kala-ghoda-coral-tote-2.jpg',
        alt: 'Close-up of coral calfskin leather and brushed brass hardware on Kala Ghoda Tote',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Leather Bags',
    colors: [
      { name: 'Coral', hex: '#E86A58' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: true,
    trending: true,
    badge: 'Signature Piece',
    tags: ['bag', 'tote', 'leather', 'coral', 'accessories'],
  },
  {
    id: 'acc-02',
    slug: 'malabar-silk-foulard',
    name: 'Malabar Botanical Silk Foulard',
    shortDescription:
      'Hand-rolled 16-momme Mulberry silk square scarf in sunlit botanicals.',
    description:
      'Printed in small dye lots on luminous 16-momme Mulberry silk twill, the Malabar Foulard features hand-illustrated coastal florals in butter yellow and coral with meticulously hand-rolled edges.',
    details: [
      '100% 16-momme Mulberry silk twill',
      'Hand-rolled hems finished by atelier artisans',
      'Generous 90 cm × 90 cm square drape',
      'Dry clean only; arrives in ivory keepsake box',
    ],
    priceInr: 6400,
    images: [
      {
        src: '/images/products/malabar-silk-foulard-1.jpg',
        alt: 'Malabar Botanical Silk Foulard draped on warm ivory linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/malabar-silk-foulard-2.jpg',
        alt: 'Macro view of hand-rolled hem and botanical print on Malabar Silk Foulard',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Silk Scarves',
    colors: [
      { name: 'Butter', hex: '#F4D35E' },
      { name: 'Coral', hex: '#E86A58' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: true,
    badge: 'New Arrival',
    tags: ['scarf', 'silk', 'foulard', 'floral', 'butter', 'coral'],
  },
  {
    id: 'acc-03',
    slug: 'colaba-cobalt-sunglasses',
    name: 'Colaba Cobalt Acetate Sunglasses',
    shortDescription:
      'Sculpted translucent cobalt & Havana tortoiseshell optical frames.',
    description:
      'Milled from plant-based Italian Mazzucchelli cellulose acetate, the Colaba frame pairs translucent cobalt fronts with warm tortoiseshell temples and 100% UVA/UVB protective brown mineral lenses.',
    details: [
      'Hand-finished Italian cellulose acetate',
      'CR-39 UV400 tinted sun lenses with anti-reflective inner coat',
      'Five-barrel German silver hinges',
      'Includes pebbled leather case and microfiber cloth',
    ],
    priceInr: 9800,
    images: [
      {
        src: '/images/products/colaba-cobalt-sunglasses-1.jpg',
        alt: 'Colaba Cobalt and tortoiseshell sunglasses resting on travertine block',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/colaba-cobalt-sunglasses-2.jpg',
        alt: 'Side temple detail of Colaba Cobalt Acetate Sunglasses',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Eyewear',
    colors: [
      { name: 'Cobalt', hex: '#2248B8' },
      { name: 'Espresso', hex: '#4A3428' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: false,
    trending: true,
    tags: ['sunglasses', 'eyewear', 'cobalt', 'tortoise', 'accessories'],
  },
  {
    id: 'acc-04',
    slug: 'wisteria-pebbled-crossbody',
    name: 'Wisteria Pebbled Crossbody',
    shortDescription:
      'Compact pastel lavender leather bag with faceted brushed gold clasp.',
    description:
      'Designed for effortless day-to-evening transitions, the Wisteria Crossbody pairs whisper-soft lavender calfskin with an architectural geometric clasp and adjustable crossbody strap.',
    details: [
      'Supple Italian pebbled calfskin in soft lavender',
      'Custom-cast faceted brushed brass push clasp',
      'Two accordion compartments plus interior zip pocket',
      'Dimensions: 22 cm × 16 cm × 7.5 cm',
    ],
    priceInr: 16200,
    images: [
      {
        src: '/images/products/wisteria-pebbled-crossbody-1.jpg',
        alt: 'Wisteria Pebbled Crossbody bag in lavender leather with brushed gold clasp',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/wisteria-pebbled-crossbody-2.jpg',
        alt: 'Geometric gold clasp detail on Wisteria Pebbled Crossbody',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Leather Bags',
    colors: [
      { name: 'Lavender', hex: '#A992D8' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: true,
    trending: false,
    badge: 'New Arrival',
    tags: ['bag', 'crossbody', 'lavender', 'leather'],
  },
  {
    id: 'acc-05',
    slug: 'saddle-bridle-waist-belt',
    name: 'Saddle Bridle Waist Belt',
    shortDescription:
      'Vegetable-tanned espresso bridle leather belt with cast brass buckle.',
    description:
      'Cut from heavy vegetable-tanned bridle hide that develops a rich patina over decades, finished with twin keeper loops and a sand-cast solid brass horseshoe buckle.',
    details: [
      'Vegetable-tanned full-grain bridle leather',
      'Sand-cast solid brushed brass buckle',
      '3.2 cm width suited to trousers and silk trenches',
      'Hand-burnished beveled edges',
    ],
    priceInr: 5800,
    images: [
      {
        src: '/images/products/saddle-bridle-waist-belt-1.jpg',
        alt: 'Coiled Saddle Bridle Waist Belt in espresso leather with brass buckle',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/saddle-bridle-waist-belt-2.jpg',
        alt: 'Sand-cast brass buckle detail on Saddle Bridle Waist Belt',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Belts',
    colors: [
      { name: 'Espresso', hex: '#4A3428' },
      { name: 'Gold', hex: '#C8A252' },
    ],
    sizes: ['S', 'M', 'L'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: false,
    trending: false,
    tags: ['belt', 'leather', 'espresso', 'brass'],
  },
  {
    id: 'acc-06',
    slug: 'sunlit-coral-cardholder',
    name: 'Sunlit Coral Leather Cardholder',
    shortDescription:
      'Slim four-slot grained calfskin card sleeve with contrast edge paint.',
    description:
      'Crafted from off-cuts of our Kala Ghoda tote leather as part of our zero-waste studio initiative, this slim cardholder houses four cards and folded notes without pocket bulk.',
    details: [
      'Upcycled full-grain pebbled calfskin',
      'Four card slots plus central slip pocket',
      'Hand-painted tonal coral edges',
      'Dimensions: 10 cm × 7.5 cm',
    ],
    priceInr: 4200,
    images: [
      {
        src: '/images/products/sunlit-coral-cardholder-1.jpg',
        alt: 'Sunlit Coral Leather Cardholder flat-lay on warm natural linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/sunlit-coral-cardholder-2.jpg',
        alt: 'Fine stitching detail on Sunlit Coral Leather Cardholder',
        aspectRatio: '3:4',
      },
    ],
    category: 'accessories',
    subcategory: 'Small Leather Goods',
    colors: [{ name: 'Coral', hex: '#E86A58' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: false,
    tags: ['cardholder', 'wallet', 'leather', 'coral', 'gift'],
  },

  // =========================================================================
  // CLOTHING (6)
  // =========================================================================
  {
    id: 'clo-01',
    slug: 'atelier-lavender-silk-trench',
    name: 'Atelier Lavender Silk Trench',
    shortDescription:
      'Fluid double-breasted Mulberry silk trench coat with storm flap.',
    description:
      'An unmistakable MAISON silhouette cut from luminous weighted Mulberry silk twill in soft wisteria lavender. Tailored with horn buttons, deep raglan sleeves, and a self-tie waist belt that moves like liquid.',
    details: [
      '100% heavy-gauge Mulberry silk twill',
      'Breathable Bemberg cupro half-lining',
      'Detachable tonal tie belt and storm cuffs',
      'Tailored in our Mumbai atelier',
    ],
    priceInr: 28500,
    compareAtPriceInr: 32000,
    images: [
      {
        src: '/images/products/atelier-lavender-silk-trench-1.jpg',
        alt: 'Model wearing the Atelier Lavender Silk Trench over ivory trousers',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/atelier-lavender-silk-trench-2.jpg',
        alt: 'Lapel and collar construction of Atelier Lavender Silk Trench',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Outerwear',
    colors: [
      { name: 'Lavender', hex: '#A992D8' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockStatus: 'low_stock',
    featured: true,
    newArrival: true,
    trending: true,
    badge: 'Hero Piece',
    tags: ['trench', 'coat', 'silk', 'lavender', 'outerwear', 'clothing'],
  },
  {
    id: 'clo-02',
    slug: 'juhu-cobalt-tailored-blazer',
    name: 'Juhu Cobalt Tailored Blazer',
    shortDescription:
      'Single-breasted cobalt wool-silk jacket with hand-picked lapels.',
    description:
      'Sharply shouldered yet effortless in summer weight, the Juhu Blazer is woven from crisp tropical wool blended with raw silk for a saturated cobalt luster that transitions from gallery mornings to late dinners.',
    details: [
      '65% superfine merino wool, 35% raw Mulberry silk',
      'Covered single-button closure with working cuffs',
      'Dual welt pockets and internal ticket pocket',
      'Dry clean only',
    ],
    priceInr: 24800,
    images: [
      {
        src: '/images/products/juhu-cobalt-tailored-blazer-1.jpg',
        alt: 'Editorial portrait in the Juhu Cobalt Tailored Blazer styled with a coral scarf',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/juhu-cobalt-tailored-blazer-2.jpg',
        alt: 'Tailored notch lapel and button detail of Juhu Cobalt Tailored Blazer',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Tailoring',
    colors: [
      { name: 'Cobalt', hex: '#2248B8' },
      { name: 'Coral', hex: '#E86A58' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: false,
    trending: true,
    badge: 'Campaign Look',
    tags: ['blazer', 'jacket', 'cobalt', 'suiting', 'silk', 'clothing'],
  },
  {
    id: 'clo-03',
    slug: 'sunlit-butter-silk-shirt',
    name: 'Sunlit Butter Silk Shirt',
    shortDescription:
      'Relaxed-drape butter-yellow crepe de chine button-down shirt.',
    description:
      'Washed for an ultra-soft matte sheen, our Sunlit Butter Silk Shirt features slightly dropped shoulders, French seams, and iridescent Trochus mother-of-pearl buttons.',
    details: [
      '100% sand-washed Mulberry crepe de chine silk',
      'Genuine mother-of-pearl buttons',
      'Curved shirttail hem for tucked or loose wear',
      'Gentle hand wash cold or dry clean',
    ],
    priceInr: 11400,
    images: [
      {
        src: '/images/products/sunlit-butter-silk-shirt-1.jpg',
        alt: 'Sunlit Butter Silk Shirt styled with ivory pleated trousers',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/sunlit-butter-silk-shirt-2.jpg',
        alt: 'Full silhouette view of Sunlit Butter Silk Shirt',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Shirts & Tops',
    colors: [
      { name: 'Butter', hex: '#F4D35E' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: true,
    badge: 'New Arrival',
    tags: ['shirt', 'silk', 'butter', 'yellow', 'top', 'clothing'],
  },
  {
    id: 'clo-04',
    slug: 'ivory-pleated-linen-trousers',
    name: 'Ivory Pleated Linen-Silk Trousers',
    shortDescription:
      'High-waisted wide-leg trousers in breathable Belgian flax & silk.',
    description:
      'Engineered with deep front pleats and an elongated wide leg, these warm ivory trousers balance architectural tailoring with crisp breathability suited to warm Indian summers.',
    details: [
      '72% Belgian flax linen, 28% Mulberry silk',
      'High-rise tailored waistband with horn button tab',
      'Side slant pockets and twin back welt pockets',
      'Full length with generous 5 cm blind hem allowance',
    ],
    priceInr: 12600,
    images: [
      {
        src: '/images/products/ivory-pleated-linen-trousers-1.jpg',
        alt: 'Ivory Pleated Linen-Silk Trousers showing wide-leg drape',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/ivory-pleated-linen-trousers-2.jpg',
        alt: 'Tailored crease and hem of Ivory Pleated Linen-Silk Trousers',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Trousers',
    colors: [{ name: 'Ivory', hex: '#FAF7F2' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: false,
    trending: false,
    tags: ['trousers', 'pants', 'linen', 'ivory', 'tailoring', 'clothing'],
  },
  {
    id: 'clo-05',
    slug: 'coral-silk-drape-scarf-set',
    name: 'Coral Silk Cravat & Collar Set',
    shortDescription:
      'Fluid bias-cut coral cravat drape made to layer over tailoring.',
    description:
      'A signature styling companion from our Resort ’26 campaign, cut on the true bias in double-faced coral silk habotai to frame blazers, crisp shirting, or bare collarbones.',
    details: [
      '100% double-faced coral Mulberry silk',
      'Bias-cut construction for effortless knot and drape',
      'Invisible hand-finished edge stitching',
      'Length: 145 cm × 18 cm',
    ],
    priceInr: 8900,
    images: [
      {
        src: '/images/products/coral-silk-drape-scarf-set-1.jpg',
        alt: 'Coral silk cravat drape layered beneath a cobalt tailored blazer',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/coral-silk-drape-scarf-set-2.jpg',
        alt: 'Campaign look styling the Coral Silk Cravat & Collar Set',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Silk Layering',
    colors: [
      { name: 'Coral', hex: '#E86A58' },
      { name: 'Cobalt', hex: '#2248B8' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: false,
    trending: false,
    tags: ['silk', 'coral', 'drape', 'layering', 'clothing'],
  },
  {
    id: 'clo-06',
    slug: 'handloom-atelier-linen-set',
    name: 'Handloom Atelier Linen Tunic Set',
    shortDescription:
      'Relaxed bespoke-dyed handloom linen shirt & lounge trouser pairing.',
    description:
      'Available across our four signature natural dye baths—coral terracotta, wisteria lavender, indigo cobalt, and butter ochre—each handloom set is woven on wooden shuttle looms and garment-washed for lived-in softness.',
    details: [
      '100% handwoven Indian and Belgian flax linen',
      'AZO-free botanical & mineral small-batch dyes',
      'Includes relaxed tunic shirt and drawstring trouser',
      'Pre-washed to eliminate shrinkage',
    ],
    priceInr: 19400,
    images: [
      {
        src: '/images/products/handloom-atelier-linen-set-1.jpg',
        alt: 'Bolts of coral, lavender, cobalt, and butter handloom linen on MAISON atelier table',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/handloom-atelier-linen-set-2.jpg',
        alt: 'Atelier handloom fabric racks in Mumbai studio',
        aspectRatio: '3:4',
      },
    ],
    category: 'clothing',
    subcategory: 'Resort Sets',
    colors: [
      { name: 'Coral', hex: '#E86A58' },
      { name: 'Lavender', hex: '#A992D8' },
      { name: 'Cobalt', hex: '#2248B8' },
      { name: 'Butter', hex: '#F4D35E' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: false,
    badge: 'Atelier Dye',
    tags: ['linen', 'handloom', 'set', 'coral', 'lavender', 'cobalt', 'butter'],
  },

  // =========================================================================
  // JEWELLERY (6)
  // =========================================================================
  {
    id: 'jew-01',
    slug: 'vermeil-tide-sculptural-cuff',
    name: 'Vermeil Tide Sculptural Cuff',
    shortDescription:
      'Hand-forged 18k gold vermeil open cuff with rippled satin finish.',
    description:
      'Cast from hand-carved wax in recycled sterling silver and plated in 3 microns of 18k warm yellow gold, the Tide Cuff catches sunlight along undulating sculptural ridges.',
    details: [
      '2.5–3 micron 18k gold vermeil over recycled 925 sterling silver',
      'Hand-brushed satin architectural finish',
      'Subtle open back adjusts gently to wrist contours',
      'Weight: 48 grams; hallmark stamped',
    ],
    priceInr: 14500,
    images: [
      {
        src: '/images/products/vermeil-tide-sculptural-cuff-1.jpg',
        alt: 'Vermeil Tide Sculptural Cuff in brushed 18k gold resting on travertine',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/vermeil-tide-sculptural-cuff-2.jpg',
        alt: 'Undulating satin gold surface detail of Vermeil Tide Sculptural Cuff',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Bracelets & Cuffs',
    colors: [{ name: 'Gold', hex: '#C8A252' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: true,
    trending: true,
    badge: 'Bestseller',
    tags: ['cuff', 'bracelet', 'gold', 'vermeil', 'jewellery'],
  },
  {
    id: 'jew-02',
    slug: 'baroque-pearl-drop-earrings',
    name: 'Baroque Freshwater Pearl Drops',
    shortDescription:
      'Organic baroque pearls suspended from hammered 18k vermeil posts.',
    description:
      'Each pair is matched by hand in our studio so two naturally asymmetric baroque freshwater pearls swing softly below hammered solid vermeil disc studs.',
    details: [
      'Natural cultured baroque freshwater pearls (14–16 mm)',
      '18k gold vermeil hammered disc studs & posts',
      'Featherlight 5.4 g per earring for all-day comfort',
      'Hypoallergenic sterling silver butterfly backs',
    ],
    priceInr: 7900,
    images: [
      {
        src: '/images/products/baroque-pearl-drop-earrings-1.jpg',
        alt: 'Baroque Freshwater Pearl Drops with hammered gold studs on travertine',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/baroque-pearl-drop-earrings-2.jpg',
        alt: 'Natural luster detail of Baroque Freshwater Pearl Drops',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Earrings',
    colors: [
      { name: 'Ivory', hex: '#FAF7F2' },
      { name: 'Gold', hex: '#C8A252' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: true,
    tags: ['earrings', 'pearl', 'gold', 'ivory', 'jewellery'],
  },
  {
    id: 'jew-03',
    slug: 'hammered-sunburst-signet-ring',
    name: 'Hammered Sunburst Signet Ring',
    shortDescription:
      'Tactile hand-planished 18k vermeil signet ring with organic bezel.',
    description:
      'Inspired by heirloom Mediterranean signets, this low-profile statement ring is hand-planished with tiny concave facets that catch warm candlelight at every angle.',
    details: [
      '18k gold vermeil over solid 925 sterling silver',
      'Comfort-fit rounded inner band',
      'Bezel face: 13 mm × 11 mm',
      'Available in ring sizes 6, 7, and 8',
    ],
    priceInr: 4600,
    images: [
      {
        src: '/images/products/hammered-sunburst-signet-ring-1.jpg',
        alt: 'Hammered Sunburst Signet Ring in satin 18k gold on travertine',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/hammered-sunburst-signet-ring-2.jpg',
        alt: 'Planished bezel texture of Hammered Sunburst Signet Ring',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Rings',
    colors: [{ name: 'Gold', hex: '#C8A252' }],
    sizes: ['6', '7', '8'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: false,
    trending: true,
    tags: ['ring', 'signet', 'gold', 'vermeil', 'jewellery'],
  },
  {
    id: 'jew-04',
    slug: 'solstice-wave-vermeil-ring',
    name: 'Solstice Wave Ribbon Ring',
    shortDescription:
      'Double-band sculptural ribbon ring crafted in satin 18k gold vermeil.',
    description:
      'Two fluid golden ribbons cross gently across the finger in an airy open silhouette—substantive enough to wear solo, light enough for everyday layering.',
    details: [
      '3-micron 18k gold vermeil over recycled silver',
      'Dual sculptural open-wave profile',
      'Tarnish-resistant studio protective finish',
      'Available in ring sizes 6, 7, and 8',
    ],
    priceInr: 5400,
    images: [
      {
        src: '/images/products/solstice-wave-vermeil-ring-1.jpg',
        alt: 'Solstice Wave Ribbon Ring in warm gold resting on ivory linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/solstice-wave-vermeil-ring-2.jpg',
        alt: 'Macro view of sculpted golden ribbon curve on Solstice Wave Ring',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Rings',
    colors: [{ name: 'Gold', hex: '#C8A252' }],
    sizes: ['6', '7', '8'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: false,
    trending: false,
    tags: ['ring', 'wave', 'gold', 'jewellery'],
  },
  {
    id: 'jew-05',
    slug: 'kala-gold-filigree-drops',
    name: 'Kala Sculpted Gold Drops',
    shortDescription:
      'Openwork sculptural gold statement earrings featured in our campaign.',
    description:
      'Lightweight yet boldly architectural, the Kala Drops reinterpret heritage Indian filigree into organic open-cut forms finished in warm satin 18k gold vermeil.',
    details: [
      '18k gold vermeil over hollow-cast sterling silver',
      'Drop length: 4.2 cm',
      'Balanced post placement sits flush on the lobe',
      'Hand-polished inner cutouts',
    ],
    priceInr: 6800,
    images: [
      {
        src: '/images/products/kala-gold-filigree-drops-1.jpg',
        alt: 'Model wearing Kala Sculpted Gold Drops in warm studio light',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/kala-gold-filigree-drops-2.jpg',
        alt: 'Close portrait view of Kala Sculpted Gold Drops earring profile',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Earrings',
    colors: [{ name: 'Gold', hex: '#C8A252' }],
    sizes: ['One Size'],
    stockStatus: 'low_stock',
    featured: false,
    newArrival: true,
    trending: false,
    badge: 'Low Stock',
    tags: ['earrings', 'gold', 'filigree', 'statement', 'jewellery'],
  },
  {
    id: 'jew-06',
    slug: 'atelier-vermeil-heirloom-trio',
    name: 'Atelier Vermeil Heirloom Set',
    shortDescription:
      'Collector’s suite pairing the Tide Cuff, Pearl Drops, and Sunburst Signet.',
    description:
      'A limited collector’s archive presentation housing our three foundational 18k vermeil silhouettes inside a custom travertine-toned linen presentation tray.',
    details: [
      'Includes Tide Cuff, Baroque Pearl Drops & Sunburst Signet',
      'Crafted in 18k gold vermeil over 925 sterling silver',
      'Numbered edition of 50 sets',
      'Presented in velvet-lined MAISON archive case',
    ],
    priceInr: 22000,
    images: [
      {
        src: '/images/products/atelier-vermeil-heirloom-trio-1.jpg',
        alt: 'Atelier Vermeil Heirloom Set featuring gold cuff, pearl earrings, and signet ring',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/atelier-vermeil-heirloom-trio-2.jpg',
        alt: 'Detail arrangement of the Atelier Vermeil Heirloom Set',
        aspectRatio: '3:4',
      },
    ],
    category: 'jewellery',
    subcategory: 'Collector Sets',
    colors: [
      { name: 'Gold', hex: '#C8A252' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['One Size'],
    stockStatus: 'out_of_stock',
    featured: false,
    newArrival: false,
    trending: false,
    badge: 'Sold Out',
    tags: ['set', 'gift', 'gold', 'pearl', 'cuff', 'ring', 'jewellery'],
  },

  // =========================================================================
  // LIFESTYLE (6)
  // =========================================================================
  {
    id: 'lif-01',
    slug: 'cobalt-glazed-amphora-vase',
    name: 'Cobalt Glazed Amphora Vase',
    shortDescription:
      'Wheel-thrown speckled stoneware vessel in deep kiln-fired cobalt glaze.',
    description:
      'Thrown by hand on a kick wheel and fired twice at 1,240°C, this sculptural stoneware amphora showcases organic iron speckles peeking beneath a luminous Mediterranean cobalt glaze.',
    details: [
      'High-fired glazed Indian stoneware clay',
      'Watertight interior for fresh or dried botanicals',
      'Height: 26 cm · Diameter: 17 cm',
      'Individually signed on the unglazed foot ring',
    ],
    priceInr: 4800,
    images: [
      {
        src: '/images/products/cobalt-glazed-amphora-vase-1.jpg',
        alt: 'Cobalt Glazed Amphora Vase holding dried botanicals on sunlit cream linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/cobalt-glazed-amphora-vase-2.jpg',
        alt: 'Deep speckled cobalt glaze texture on Amphora Vase',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Ceramics',
    colors: [{ name: 'Cobalt', hex: '#2248B8' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: true,
    trending: true,
    badge: 'Atelier Ceramic',
    tags: ['vase', 'ceramic', 'stoneware', 'cobalt', 'home', 'lifestyle'],
  },
  {
    id: 'lif-02',
    slug: 'fluted-beeswax-pillar-candle',
    name: 'Fluted Beeswax Pillar Candle',
    shortDescription:
      'Hand-poured pure Indian wildflower beeswax candle with honeyed warmth.',
    description:
      'Cast in bespoke fluted architectural molds using 100% unrefined Indian wildflower beeswax—naturally butter-yellow with a subtle honeyed aroma and clean, soot-free cotton wick burn.',
    details: [
      '100% pure filtered Indian wildflower beeswax',
      'Braided unbleached cotton wick (approx. 55 hr burn)',
      'Zero synthetic fragrance or paraffin',
      'Height: 16 cm · Diameter: 7.5 cm',
    ],
    priceInr: 2800,
    images: [
      {
        src: '/images/products/fluted-beeswax-pillar-candle-1.jpg',
        alt: 'Fluted Beeswax Pillar Candle in warm butter yellow on linen table',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/fluted-beeswax-pillar-candle-2.jpg',
        alt: 'Architectural arched fluting detail on Beeswax Pillar Candle',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Candles & Scent',
    colors: [{ name: 'Butter', hex: '#F4D35E' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: false,
    trending: true,
    tags: ['candle', 'beeswax', 'butter', 'fragrance', 'lifestyle'],
  },
  {
    id: 'lif-03',
    slug: 'cobalt-stoneware-catchall-tray',
    name: 'Cobalt Stoneware Catchall Dish',
    shortDescription:
      'Speckled wheel-thrown ceramic dish for jewellery, keys, and bedside rituals.',
    description:
      'A pocket-sized sculptural accent for vanity or entryway tables, finished in the same deep cobalt ash glaze as our Amphora Vase with a tactile raw clay base.',
    details: [
      'Wheel-thrown high-fired stoneware',
      'Dishwasher safe; food-safe mineral glaze',
      'Diameter: 14 cm · Depth: 3.5 cm',
      'Subtle natural glaze variation per piece',
    ],
    priceInr: 3200,
    images: [
      {
        src: '/images/products/cobalt-stoneware-catchall-tray-1.jpg',
        alt: 'Overhead view of Cobalt Stoneware Catchall Dish on ivory linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/cobalt-stoneware-catchall-tray-2.jpg',
        alt: 'Kiln-speckled cobalt glaze rim detail on Catchall Dish',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Ceramics',
    colors: [{ name: 'Cobalt', hex: '#2248B8' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: false,
    tags: ['ceramic', 'tray', 'dish', 'cobalt', 'lifestyle'],
  },
  {
    id: 'lif-04',
    slug: 'organic-flax-table-napkin-set',
    name: 'Organic Flax Table Napkin Set',
    shortDescription:
      'Set of four enzyme-washed unbleached Belgian-Indian flax napkins.',
    description:
      'Woven from long-staple flax in natural undyed ivory-oatmeal tones with mitered corners and subtle slub texture that softens beautifully with every wash.',
    details: [
      'Set of 4 generous dinner napkins (48 cm × 48 cm)',
      '100% heavy 210 gsm organic flax linen',
      'Classic mitered borders with double-needle stitch',
      'Machine washable cold; line dry',
    ],
    priceInr: 2900,
    images: [
      {
        src: '/images/products/organic-flax-table-napkin-set-1.jpg',
        alt: 'Folded Organic Flax Table Napkin Set resting beside beeswax candle',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/organic-flax-table-napkin-set-2.jpg',
        alt: 'Mitered border stitching detail on Organic Flax Napkin',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Table Textiles',
    colors: [{ name: 'Ivory', hex: '#FAF7F2' }],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: false,
    trending: false,
    tags: ['linen', 'napkin', 'table', 'ivory', 'home', 'lifestyle'],
  },
  {
    id: 'lif-05',
    slug: 'sunlit-foulard-linen-throw',
    name: 'Sunlit Butter Silk-Linen Throw',
    shortDescription:
      'Luminous butter-yellow silk-linen drape for daybed, sofa, or dining table.',
    description:
      'Combining the gentle slub of fine linen with the golden sheen of Mulberry silk, this oversized sunlit throw layers effortless warmth across minimalist upholstery or outdoor dining tables.',
    details: [
      '55% Mulberry silk, 45% fine flax linen',
      'Dimensions: 140 cm × 210 cm',
      'Hand-finished rolled selvedge border',
      'Breathable four-season weight',
    ],
    priceInr: 7600,
    images: [
      {
        src: '/images/products/sunlit-foulard-linen-throw-1.jpg',
        alt: 'Butter-yellow Sunlit Silk-Linen Throw softly draped across cream table',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/sunlit-foulard-linen-throw-2.jpg',
        alt: 'Editorial flat-lay featuring the Sunlit Butter Silk-Linen Throw',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Home Textiles',
    colors: [
      { name: 'Butter', hex: '#F4D35E' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: true,
    newArrival: false,
    trending: false,
    tags: ['throw', 'textile', 'linen', 'butter', 'home', 'lifestyle'],
  },
  {
    id: 'lif-06',
    slug: 'atelier-stoneware-candle-edit',
    name: 'Atelier Table Ritual Gift Box',
    shortDescription:
      'Curated pairing of Cobalt Amphora Vase, Fluted Candle & Flax Napkins.',
    description:
      'An instant sunlit tablescape gift box uniting our three signature lifestyle pieces—wheel-thrown cobalt stoneware, fluted wildflower beeswax, and organic flax table linen.',
    details: [
      'Includes Cobalt Amphora Vase, Beeswax Candle & 2 Flax Napkins',
      'Gift-wrapped in recycled ivory cotton paper',
      'Optional handwritten atelier note card at checkout',
      'Crafted across Pondicherry and Mumbai studios',
    ],
    priceInr: 6500,
    compareAtPriceInr: 7900,
    images: [
      {
        src: '/images/products/atelier-stoneware-candle-edit-1.jpg',
        alt: 'Atelier Table Ritual Gift Box arrangement on cream linen',
        aspectRatio: '3:4',
      },
      {
        src: '/images/products/atelier-stoneware-candle-edit-2.jpg',
        alt: 'Detail of stoneware glaze, beeswax fluting, and linen weave',
        aspectRatio: '3:4',
      },
    ],
    category: 'lifestyle',
    subcategory: 'Curated Sets',
    colors: [
      { name: 'Cobalt', hex: '#2248B8' },
      { name: 'Butter', hex: '#F4D35E' },
      { name: 'Ivory', hex: '#FAF7F2' },
    ],
    sizes: ['One Size'],
    stockStatus: 'in_stock',
    featured: false,
    newArrival: true,
    trending: true,
    badge: 'Gift Set',
    tags: ['gift', 'set', 'candle', 'ceramic', 'linen', 'lifestyle'],
  },
];

export function getProductBySlug(slug?: string): Product | undefined {
  if (!slug) {
    return undefined;
  }
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export interface ColorFilterOption {
  name: string;
  hex: string;
}

export function getAllFilterColors(): ColorFilterOption[] {
  const map = new Map<string, string>();
  for (const product of PRODUCTS) {
    for (const color of product.colors) {
      if (!map.has(color.name)) {
        map.set(color.name, color.hex);
      }
    }
  }
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
}

export function getAllFilterSizes(): string[] {
  const preferredOrder = ['XS', 'S', 'M', 'L', 'XL', '6', '7', '8', 'One Size'];
  const present = new Set<string>();
  for (const product of PRODUCTS) {
    for (const size of product.sizes) {
      present.add(size);
    }
  }
  return preferredOrder.filter((size) => present.has(size));
}
