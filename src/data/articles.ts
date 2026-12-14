export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: string;
  featured?: boolean;
  sections: {
    heading?: string;
    paragraphs: string[];
    pullQuote?: string;
  }[];
}

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'slow-skincare-and-the-art-of-barrier-kindness',
    title: 'Slow Skincare and the Art of Barrier Kindness',
    excerpt:
      'Why stepping back from ten-step routines in favour of quiet, moisture-first botanical layers brings lasting radiance back to daily care.',
    category: 'Skin Rituals',
    readTime: '5 min read',
    publishedAt: 'November 2026',
    author: 'Ray Editorial Studio',
    image: '/images/ray-blog-skincare.webp',
    featured: true,
    sections: [
      {
        paragraphs: [
          'For years, modern skincare encouraged urgency—stronger acids, faster turnarounds, and crowded shelves. Yet skin rarely thrives on haste. When we observe how healthy skin behaves, it asks for remarkably little: gentle cleansing, sustained hydration, and calm protection.',
          'At Ray Wellness, we frame skincare as an act of listening rather than correction. Applying a botanical serum onto damp skin takes thirty quiet seconds, yet that single pause transforms how moisture settles and how your morning begins.',
        ],
        pullQuote:
          'When care becomes unhurried, consistency follows naturally—and consistency is where true luminosity lives.',
      },
      {
        heading: 'Damp-Skin Layering, Simplified',
        paragraphs: [
          'Water-binding humectants such as aloe vera distillate work best when there is already light moisture present on the skin. Instead of drying your face completely after rinsing, gently press with soft linen and apply two to three drops of serum while skin still feels cool.',
          'Follow with a comforting plant-lipid cream to seal hydration in without heaviness. Three thoughtful steps, executed gently, outlast complicated regimens every season.',
        ],
      },
      {
        heading: 'Designing a Calm Vanity',
        paragraphs: [
          'Keep only what you genuinely reach for within sight. Amber glass vessels, warm morning light, and tactile textures turn an automatic chore into a grounded five-minute sanctuary.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'the-sunday-rosemary-oil-tradition',
    title: 'The Sunday Rosemary Oil Tradition, Reimagined',
    excerpt:
      'Revisiting the timeless cadence of warm herbal hair oiling, scalp massage, and intentional detachment from weekly noise.',
    category: 'Hair Care',
    readTime: '4 min read',
    publishedAt: 'October 2026',
    author: 'Ray Editorial Studio',
    image: '/images/ray-blog-haircare.webp',
    sections: [
      {
        paragraphs: [
          'Long before haircare became clinical, generations across South Asia treated Sunday oil massage as non-negotiable care—not solely for glossy lengths, but for the stillness it offered the mind.',
          'Warm botanical infusions of rosemary, hibiscus, and cold-pressed seed oils soften the cuticle while fingertips stimulate tension-held areas along the crown and temples.',
        ],
        pullQuote:
          'Five deliberate minutes at the roots can soften both your hair texture and the pace of an entire weekend.',
      },
      {
        heading: 'How to Practice Without Rush',
        paragraphs: [
          'Apply oil sparingly directly to the scalp rather than drenching the hair. Use the pads of your fingers—never nails—in small circular motions starting at the nape of the neck and moving upward.',
          'Allow the botanicals to rest for thirty minutes while you read or steep tea, then cleanse gently with lukewarm water and a mild botanical wash.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'designing-an-evening-wind-down-sanctuary',
    title: 'Designing an Evening Wind-Down Sanctuary at Home',
    excerpt:
      'Small sensory shifts—from warm amber light to grounding vetiver and chamomile—that signal to the body it is safe to rest.',
    category: 'Wellness',
    readTime: '6 min read',
    publishedAt: 'October 2026',
    author: 'Ray Editorial Studio',
    image: '/images/ray-blog-wellness.webp',
    sections: [
      {
        paragraphs: [
          'Modern days rarely have a clear closing bell. Screens follow us from desk to pillow, blurring the boundary between exertion and rest. Creating a physical transition ritual helps bridge that gap.',
          'Think of evening care as dimming the volume across every sense: softer lighting, warm water, comforting fabrics, and earthy botanical scents.',
        ],
        pullQuote:
          'Rest is not the absence of activity; it is an environment we deliberately cultivate before sleep.',
      },
      {
        heading: 'Three Cues for Deep Restoration',
        paragraphs: [
          'First, shift overhead white lights to warm bedside lamps an hour before sleep. Second, step into a warm shower or bath with grounding aromatics such as vetiver or eucalyptus.',
          'Finally, apply a light pulse-point oil to your wrists, take three unhurried breaths, and leave devices outside the bedroom whenever possible.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string | undefined): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
