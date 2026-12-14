import { CategorySlug } from './categories';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  originalPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  ritualTag: 'morning-glow' | 'healthy-hair' | 'everyday-body-care' | 'evening-wellness';
  price: number;
  originalPrice?: number;
  isFeatured?: boolean;
  isOfferBundle?: boolean;
  offerBadge?: string;
  cardTone: string;
  image: string;
  hoverImage: string;
  gallery: string[];
  description: string;
  benefits: string[];
  keyBotanicals: string[];
  ingredientsNote: string;
  howToUse: string;
  shippingNote: string;
  variants: ProductVariant[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'rw-skin-01',
    slug: 'aloe-neroli-dew-serum',
    name: 'Aloe & Neroli Dew Serum',
    subtitle: 'Sample SKU • Hydrating Botanical Concentrate',
    category: 'skin-care',
    categoryLabel: 'Skin Care',
    ritualTag: 'morning-glow',
    price: 1850,
    originalPrice: 2200,
    isFeatured: true,
    cardTone: '#E8E4D8',
    image: '/images/ray-skincare.webp',
    hoverImage: '/images/ray-morning.webp',
    gallery: ['/images/ray-skincare.webp', '/images/ray-morning.webp', '/images/ray-ingredients.webp'],
    description:
      'A lightweight, water-binding botanical serum formulated to cushion skin in lasting hydration while leaving a calm, luminous finish.',
    benefits: [
      'Helps replenish surface moisture without heaviness',
      'Prepares skin smoothly for morning moisturizer or mineral protection',
      'Suitable for layering in warm and humid climates',
    ],
    keyBotanicals: ['Aloe Vera Leaf Juice', 'Neroli Floral Distillate', 'Plant-Derived Squalane'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list from final product batch documentation before launch.',
    howToUse:
      'Warm 3 to 4 drops between clean palms and press gently onto damp skin morning and evening.',
    shippingNote: 'Ships within 24–48 business hours across India. Complimentary shipping on eligible orders.',
    variants: [
      { id: '30ml', label: '30 ml Dropper', price: 1850, originalPrice: 2200 },
      { id: '50ml', label: '50 ml Apothecary', price: 2750, originalPrice: 3200 },
    ],
  },
  {
    id: 'rw-skin-02',
    slug: 'saffron-turmeric-barrier-cream',
    name: 'Turmeric & Oat Barrier Cream',
    subtitle: 'Sample SKU • Restorative Daily Moisture',
    category: 'skin-care',
    categoryLabel: 'Skin Care',
    ritualTag: 'morning-glow',
    price: 2100,
    originalPrice: 2450,
    isFeatured: true,
    cardTone: '#D5B99A',
    image: '/images/ray-morning.webp',
    hoverImage: '/images/ray-skincare.webp',
    gallery: ['/images/ray-morning.webp', '/images/ray-skincare.webp', '/images/ray-story.webp'],
    description:
      'A comforting, cloud-textured daily cream that envelops dry or sensitized skin with colloidal oat and botanical lipid support.',
    benefits: [
      'Delivers rich, non-greasy daily comfort',
      'Supports a supple, soft skin feel throughout the day',
      'Subtle natural botanical aroma with zero synthetic fragrance',
    ],
    keyBotanicals: ['Turmeric Root Extract', 'Colloidal Oat', 'Cold-Pressed Jojoba'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list from final product batch documentation before launch.',
    howToUse:
      'Apply a pearl-sized amount over serum onto face and neck using upward strokes.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '50g', label: '50 g Amber Jar', price: 2100, originalPrice: 2450 },
      { id: '100g', label: '100 g Studio Jar', price: 3600, originalPrice: 4100 },
    ],
  },
  {
    id: 'rw-skin-03',
    slug: 'hibiscus-gentle-gel-cleanser',
    name: 'Hibiscus Calm Gel Cleanser',
    subtitle: 'Sample SKU • Low-Foam Botanical Wash',
    category: 'skin-care',
    categoryLabel: 'Skin Care',
    ritualTag: 'morning-glow',
    price: 1250,
    isFeatured: false,
    cardTone: '#FAF9F5',
    image: '/images/ray-blog-skincare.webp',
    hoverImage: '/images/ray-skincare.webp',
    gallery: ['/images/ray-blog-skincare.webp', '/images/ray-skincare.webp'],
    description:
      'A silky, pH-balanced botanical cleanser that lifts daily impurities while preserving natural skin softness.',
    benefits: [
      'Cleanses gently without tightness or stripping',
      'Rinses cleanly with lukewarm water',
      'Ideal first step for morning and evening rituals',
    ],
    keyBotanicals: ['Hibiscus Flower Extract', 'Aloe Vera', 'Chamomile Hydrosol'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list prior to production launch.',
    howToUse:
      'Massage one pump onto damp skin for 30 seconds, then rinse thoroughly and pat dry with soft linen.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '120ml', label: '120 ml Glass Pump', price: 1250 },
      { id: '200ml', label: '200 ml Refill Bottle', price: 1850 },
    ],
  },
  {
    id: 'rw-hair-01',
    slug: 'rosemary-hibiscus-scalp-elixir',
    name: 'Rosemary & Hibiscus Scalp Elixir',
    subtitle: 'Sample SKU • Pre-Wash Botanical Hair Oil',
    category: 'hair-care',
    categoryLabel: 'Hair Care',
    ritualTag: 'healthy-hair',
    price: 1650,
    originalPrice: 1950,
    isFeatured: true,
    cardTone: '#343D2F',
    image: '/images/ray-haircare.webp',
    hoverImage: '/images/ray-blog-haircare.webp',
    gallery: ['/images/ray-haircare.webp', '/images/ray-blog-haircare.webp', '/images/ray-ingredients.webp'],
    description:
      'A slow-infused botanical oil blend crafted for mindful scalp massage, softening strands and nurturing roots.',
    benefits: [
      'Conditions dry scalp and imparts natural sheen to lengths',
      'Glides smoothly for a grounding pre-wash ritual',
      'Washes out cleanly without heavy residue',
    ],
    keyBotanicals: ['Rosemary Leaf Oil', 'Hibiscus Petals', 'Cold-Pressed Sesame & Almond'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list before live release.',
    howToUse:
      'Part hair into sections, apply a few drops along the scalp, and massage slowly with fingertips for 5 minutes before cleansing.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '50ml', label: '50 ml Amber Dropper', price: 1650, originalPrice: 1950 },
      { id: '100ml', label: '100 ml Apothecary', price: 2800, originalPrice: 3250 },
    ],
  },
  {
    id: 'rw-hair-02',
    slug: 'botanical-silk-cleansing-shampoo',
    name: 'Botanical Silk Hair Cleanser',
    subtitle: 'Sample SKU • Sulfate-Free Gentle Shampoo',
    category: 'hair-care',
    categoryLabel: 'Hair Care',
    ritualTag: 'healthy-hair',
    price: 1450,
    originalPrice: 1650,
    isFeatured: true,
    cardTone: '#E8E4D8',
    image: '/images/ray-blog-haircare.webp',
    hoverImage: '/images/ray-haircare.webp',
    gallery: ['/images/ray-blog-haircare.webp', '/images/ray-haircare.webp'],
    description:
      'A mild, plant-derived cleanser that lifts buildup while keeping hair soft, manageable, and naturally airy.',
    benefits: [
      'Soft, creamy lather gentle on color-treated or delicate hair',
      'Infused with aromatic rosemary and cedarwood notes',
      'Pairs seamlessly with our pre-wash scalp elixir',
    ],
    keyBotanicals: ['Aloe Barbadensis', 'Rosemary Hydrosol', 'Oat Amino Surfactants'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Update with final laboratory INCI list.',
    howToUse:
      'Emulsify a small amount with water in palms, massage into wet scalp, and rinse thoroughly.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '250ml', label: '250 ml Bottle', price: 1450, originalPrice: 1650 },
      { id: '500ml', label: '500 ml Sanctuary Size', price: 2450, originalPrice: 2800 },
    ],
  },
  {
    id: 'rw-body-01',
    slug: 'vetiver-linen-body-wash',
    name: 'Vetiver & Sage Body Wash',
    subtitle: 'Sample SKU • Aromatic Botanical Bath Cleanser',
    category: 'body-care',
    categoryLabel: 'Body Care',
    ritualTag: 'everyday-body-care',
    price: 1350,
    originalPrice: 1600,
    isFeatured: true,
    cardTone: '#FAF9F5',
    image: '/images/ray-bodycare.webp',
    hoverImage: '/images/ray-evening.webp',
    gallery: ['/images/ray-bodycare.webp', '/images/ray-evening.webp'],
    description:
      'An earthy, comforting shower cleanser combining grounding vetiver with soothing botanical humectants.',
    benefits: [
      'Leaves skin lightly scented with crisp herbal notes',
      'Maintains natural skin comfort after showering',
      'Crafted without harsh sulfates or synthetic dyes',
    ],
    keyBotanicals: ['Vetiver Root Essence', 'Clary Sage', 'Plant Glycerin'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list.',
    howToUse:
      'Work into a soft lather over damp skin using hands or a natural bath cloth, then rinse clean.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '250ml', label: '250 ml Glass Bottle', price: 1350, originalPrice: 1600 },
      { id: '500ml', label: '500 ml Refill', price: 2300, originalPrice: 2650 },
    ],
  },
  {
    id: 'rw-body-02',
    slug: 'shea-sandalwood-body-milk',
    name: 'Warm Sandalwood Body Milk',
    subtitle: 'Sample SKU • Velvet Botanical Lotion',
    category: 'body-care',
    categoryLabel: 'Body Care',
    ritualTag: 'everyday-body-care',
    price: 1750,
    originalPrice: 2050,
    isFeatured: false,
    cardTone: '#D5B99A',
    image: '/images/ray-evening.webp',
    hoverImage: '/images/ray-bodycare.webp',
    gallery: ['/images/ray-evening.webp', '/images/ray-bodycare.webp'],
    description:
      'A fluid, fast-absorbing body milk enriched with raw botanical butters for supple skin that feels satin-soft.',
    benefits: [
      'Melts into warm skin immediately after bathing',
      'Comforting woody-floral dry-down',
      'Deeply softens elbows, knees, and dry areas',
    ],
    keyBotanicals: ['Unrefined Shea', 'Sandalwood Oil', 'Sweet Almond Oil'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list.',
    howToUse:
      'Smooth generously over slightly damp skin immediately following your bath or shower.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '200ml', label: '200 ml Pump', price: 1750, originalPrice: 2050 },
    ],
  },
  {
    id: 'rw-well-01',
    slug: 'chamomile-dusk-calm-oil',
    name: 'Chamomile Dusk Pulse Oil',
    subtitle: 'Sample SKU • Evening Aromatherapy Roll-On',
    category: 'wellness',
    categoryLabel: 'Wellness',
    ritualTag: 'evening-wellness',
    price: 1150,
    originalPrice: 1350,
    isFeatured: true,
    cardTone: '#242B22',
    image: '/images/ray-wellness.webp',
    hoverImage: '/images/ray-blog-wellness.webp',
    gallery: ['/images/ray-wellness.webp', '/images/ray-blog-wellness.webp', '/images/ray-evening.webp'],
    description:
      'A pocket-sized botanical pulse-point oil formulated to accompany quiet evening wind-down rituals and mindful breathing.',
    benefits: [
      'Calming herbal aroma tailored for dusk and rest',
      'Smooth jojoba carrier base gentle on pulse points',
      'Travel-friendly amber glass roller',
    ],
    keyBotanicals: ['Roman Chamomile', 'Lavender Blossom', 'Golden Jojoba'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list.',
    howToUse:
      'Glide onto wrists, temples, and collarbones before evening journaling or rest. Inhale deeply.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '15ml', label: '15 ml Travel Roller', price: 1150, originalPrice: 1350 },
      { id: '30ml', label: '30 ml Bedside Dropper', price: 1950, originalPrice: 2300 },
    ],
  },
  {
    id: 'rw-well-02',
    slug: 'botanical-sanctuary-bath-soak',
    name: 'Eucalyptus & Mineral Bath Soak',
    subtitle: 'Sample SKU • Restorative Herbal Salt Blend',
    category: 'wellness',
    categoryLabel: 'Wellness',
    ritualTag: 'evening-wellness',
    price: 1550,
    isFeatured: false,
    cardTone: '#E8E4D8',
    image: '/images/ray-blog-wellness.webp',
    hoverImage: '/images/ray-wellness.webp',
    gallery: ['/images/ray-blog-wellness.webp', '/images/ray-wellness.webp'],
    description:
      'Mineral-rich sea salts blended with crushed botanical leaves and aromatic eucalyptus for an unhurried evening soak.',
    benefits: [
      'Dissolves effortlessly in warm bathwater',
      'Releases crisp, spa-like herbal steam',
      'Leaves skin feeling softened and refreshed',
    ],
    keyBotanicals: ['Sun-Evaporated Sea Salt', 'Eucalyptus Leaf', 'Dried Chamomile'],
    ingredientsNote:
      'Sample formulation list for storefront configuration. Replace with verified INCI list.',
    howToUse:
      'Add two generous scoops to warm running bathwater and soak for 15–20 minutes.',
    shippingNote: 'Ships within 24–48 business hours across India.',
    variants: [
      { id: '400g', label: '400 g Apothecary Jar', price: 1550 },
    ],
  },
  {
    id: 'rw-offer-01',
    slug: 'morning-sanctuary-edit-set',
    name: 'The Morning Sanctuary Edit',
    subtitle: 'Curated Gift Box • Dew Serum + Barrier Cream',
    category: 'skin-care',
    categoryLabel: 'Gift Bundle',
    ritualTag: 'morning-glow',
    price: 3350,
    originalPrice: 4650,
    isFeatured: false,
    isOfferBundle: true,
    offerBadge: 'Save 28%',
    cardTone: '#343D2F',
    image: '/images/ray-offers.webp',
    hoverImage: '/images/ray-skincare.webp',
    gallery: ['/images/ray-offers.webp', '/images/ray-skincare.webp', '/images/ray-morning.webp'],
    description:
      'Our signature two-step morning hydration pairing housed in a keepsake linen-textured presentation box tied with muted silk ribbon.',
    benefits: [
      'Includes full-size Aloe & Neroli Dew Serum (30 ml) and Turmeric & Oat Barrier Cream (50 g)',
      'Complimentary keepsake botanical gift wrapping',
      'Curated savings over individual pieces',
    ],
    keyBotanicals: ['Aloe Vera', 'Neroli Distillate', 'Turmeric & Oat'],
    ingredientsNote:
      'Sample gift bundle configuration. Individual product INCI details apply once finalized.',
    howToUse:
      'Layer Dew Serum onto damp skin followed by Barrier Cream each morning.',
    shippingNote: 'Complimentary priority dispatch in protective gift packaging.',
    variants: [
      { id: 'standard-set', label: '2-Piece Keepsake Box', price: 3350, originalPrice: 4650 },
    ],
  },
  {
    id: 'rw-offer-02',
    slug: 'dusk-to-dawn-wellness-chest',
    name: 'Dusk to Dawn Ritual Chest',
    subtitle: 'Curated Gift Box • Hair Elixir + Body Wash + Pulse Oil',
    category: 'wellness',
    categoryLabel: 'Gift Bundle',
    ritualTag: 'evening-wellness',
    price: 3500,
    originalPrice: 4900,
    isFeatured: false,
    isOfferBundle: true,
    offerBadge: 'Seasonal Edit',
    cardTone: '#242B22',
    image: '/images/ray-offers.webp',
    hoverImage: '/images/ray-evening.webp',
    gallery: ['/images/ray-offers.webp', '/images/ray-evening.webp', '/images/ray-wellness.webp'],
    description:
      'A three-piece restorative collection spanning hair oiling, evening bathing, and quiet aromatherapy.',
    benefits: [
      'Includes Scalp Elixir (50 ml), Vetiver Body Wash (250 ml), and Chamomile Pulse Oil (15 ml)',
      'Thoughtfully packaged for gifting or personal retreat',
      'Special bundled seasonal value',
    ],
    keyBotanicals: ['Rosemary', 'Vetiver', 'Roman Chamomile'],
    ingredientsNote:
      'Sample gift bundle configuration. Individual product INCI details apply once finalized.',
    howToUse:
      'Begin with a warm scalp massage, transition into a vetiver bath, and finish with pulse oil before rest.',
    shippingNote: 'Complimentary priority dispatch in protective gift packaging.',
    variants: [
      { id: '3-piece', label: '3-Piece Ritual Box', price: 3500, originalPrice: 4900 },
    ],
  },
];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
