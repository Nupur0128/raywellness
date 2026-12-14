export type CategorySlug = 'skin-care' | 'hair-care' | 'body-care' | 'wellness';

export interface CategoryInfo {
  id: string;
  number: string;
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  editorialIntro: string;
  image: string;
  secondaryImage: string;
  featuredRitual: string;
  paletteAccent: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'cat-skin',
    number: '01',
    slug: 'skin-care',
    name: 'Skin Care',
    shortLabel: 'SKIN',
    tagline: 'Luminous botanical hydration for calm, balanced skin.',
    description:
      'Formulations crafted around cold-pressed plant oils, aloe vera, and soothing floral distillates designed for gentle daily nourishment.',
    editorialIntro:
      'Designed as unhurried daily layers—lightweight cleansers, concentrated botanical serums, and restorative creams that respect the skin barrier.',
    image: '/images/ray-skincare.webp',
    secondaryImage: '/images/ray-morning.webp',
    featuredRitual: 'Morning Glow',
    paletteAccent: '#E8E4D8',
  },
  {
    id: 'cat-hair',
    number: '02',
    slug: 'hair-care',
    name: 'Hair Care',
    shortLabel: 'HAIR',
    tagline: 'Root-to-tip botanical rituals steeped in rosemary and hibiscus.',
    description:
      'Nourishing scalp elixirs, gentle botanical cleansers, and softening conditioners inspired by traditional oil infusions.',
    editorialIntro:
      'Bringing quiet intention back to hair washing and oiling—slow scalp massage, herbal infusions, and weightless botanical shine.',
    image: '/images/ray-haircare.webp',
    secondaryImage: '/images/ray-blog-haircare.webp',
    featuredRitual: 'Healthy Hair',
    paletteAccent: '#343D2F',
  },
  {
    id: 'cat-body',
    number: '03',
    slug: 'body-care',
    name: 'Body Care',
    shortLabel: 'BODY',
    tagline: 'Tactile bathing and moisture rituals for everyday restoration.',
    description:
      'Silky body cleansers, whipped botanical lotions, and aromatic bath blends formulated to soften skin and quiet the senses.',
    editorialIntro:
      'Transforming everyday bathing into a sensory pause with warm botanical aromatics, mineral-rich clays, and comforting textures.',
    image: '/images/ray-bodycare.webp',
    secondaryImage: '/images/ray-evening.webp',
    featuredRitual: 'Everyday Body Care',
    paletteAccent: '#D5B99A',
  },
  {
    id: 'cat-wellness',
    number: '04',
    slug: 'wellness',
    name: 'Wellness',
    shortLabel: 'WELLNESS',
    tagline: 'Holistic botanical blends for rest, stillness, and inner balance.',
    description:
      'Evening aromatherapy oils, herbal infusions, and mindful home-care essentials created to anchor your daily rhythm.',
    editorialIntro:
      'Rituals that extend beyond the vanity—encouraging slower mornings, restorative evenings, and a grounded relationship with self-care.',
    image: '/images/ray-wellness.webp',
    secondaryImage: '/images/ray-blog-wellness.webp',
    featuredRitual: 'Evening Wellness',
    paletteAccent: '#242B22',
  },
];

export function getCategoryBySlug(slug: string | undefined): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
