import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageMaskReveal, Reveal } from './Reveal';

interface BotanicalItem {
  id: string;
  number: string;
  name: string;
  originNote: string;
  description: string;
  ritualUse: string;
  linkedCollection: string;
  linkedLabel: string;
}

const BOTANICALS: BotanicalItem[] = [
  {
    id: 'aloe',
    number: '01',
    name: 'Aloe Vera',
    originNote: 'Cooling Botanical Humectant',
    description:
      'Cold-extracted inner leaf juice prized for its weightless, water-binding comfort. Leaves skin feeling cool, calm, and cushioned after cleansing.',
    ritualUse: 'Featured in our Aloe & Neroli Dew Serum and Hibiscus Calm Gel Cleanser sample lines.',
    linkedCollection: '/collection/skin-care',
    linkedLabel: 'Explore Skin Care',
  },
  {
    id: 'hibiscus',
    number: '02',
    name: 'Hibiscus',
    originNote: 'Floral Conditioning Extract',
    description:
      'Vibrant crimson petals steeped into gentle cleansers and traditional scalp oils to soften texture and lend natural silkiness.',
    ritualUse: 'Paired with rosemary in pre-wash scalp rituals and mild daily facial washes.',
    linkedCollection: '/collection/hair-care',
    linkedLabel: 'Explore Hair Care',
  },
  {
    id: 'turmeric',
    number: '03',
    name: 'Turmeric',
    originNote: 'Warming Golden Root',
    description:
      'A revered botanical root celebrated in South Asian self-care for comforting stressed, dry skin and promoting an even, rested appearance.',
    ritualUse: 'Combined with colloidal oat in our restorative morning barrier cream sample.',
    linkedCollection: '/collection/skin-care',
    linkedLabel: 'Explore Skin Care',
  },
  {
    id: 'extracts',
    number: '04',
    name: 'Botanical Extracts',
    originNote: 'Rosemary, Vetiver & Chamomile',
    description:
      'Aromatic leaves, roots, and blossoms distilled to anchor sensory rituals—invigorating at dawn and deeply grounding by dusk.',
    ritualUse: 'Spanning scalp massage elixirs, aromatic body washes, and evening mineral soaks.',
    linkedCollection: '/collection/wellness',
    linkedLabel: 'Explore Wellness',
  },
  {
    id: 'oils',
    number: '05',
    name: 'Natural Oils',
    originNote: 'Cold-Pressed Jojoba, Almond & Sesame',
    description:
      'Unrefined lipid-rich plant oils selected for clean absorption and barrier nourishment across hair, face, and body care.',
    ritualUse: 'Forms the silky carrier foundation of our body milks and pulse-point oils.',
    linkedCollection: '/collection/body-care',
    linkedLabel: 'Explore Body Care',
  },
];

export function IngredientShowcase() {
  const [selectedId, setSelectedId] = useState<string>(BOTANICALS[0].id);
  const prefersReduced = useReducedMotion();

  const activeBotanical =
    BOTANICALS.find((b) => b.id === selectedId) ?? BOTANICALS[0];

  return (
    <section className="py-24 lg:py-32 bg-[#E8E4D8] border-b border-[#D5B99A]/35">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Botanical Lexicon
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#292522] leading-[1.04]">
              Nature Has Its Own{' '}
              <span className="italic text-[#343D2F]">Language.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-[#77766D] max-w-sm leading-relaxed">
              Select an ingredient below to explore its botanical role across our sample ritual formulations.
            </p>
          </Reveal>
        </div>

        {/* Interactive Horizontal Botanical Selector */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6 border-b border-[#292522]/12">
          {BOTANICALS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-6 py-4 text-left shrink-0 transition-all border ${
                  active
                    ? 'bg-[#343D2F] text-[#FAF9F5] border-[#343D2F]'
                    : 'bg-[#F1EEE4] text-[#292522] border-[#D5B99A]/50 hover:border-[#292522]'
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-[0.2em] mb-1 ${
                    active ? 'text-[#D5B99A]' : 'text-[#A16D4C]'
                  }`}
                >
                  {item.number}
                </span>
                <span className="font-serif text-xl sm:text-2xl whitespace-nowrap">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visual + Revealed Botanical Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-12">
          <div className="lg:col-span-7">
            <ImageMaskReveal>
              <div className="aspect-[16/10] overflow-hidden bg-[#F1EEE4]">
                <img
                  src="/images/ray-ingredients.webp"
                  alt="Botanical flat lay featuring aloe vera, hibiscus petals, turmeric root, rosemary herbs, and natural plant oils"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </ImageMaskReveal>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBotanical.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FAF9F5] p-8 sm:p-10 border border-[#D5B99A]/40 space-y-6"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#A16D4C] block mb-2">
                    {activeBotanical.number} · {activeBotanical.originNote}
                  </span>
                  <h3 className="font-serif text-4xl text-[#292522]">
                    {activeBotanical.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#292522]/85 leading-relaxed">
                  {activeBotanical.description}
                </p>

                <div className="p-4 bg-[#F1EEE4] border-l-2 border-[#343D2F]">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#77766D] mb-1">
                    In Your Daily Ritual
                  </p>
                  <p className="text-xs sm:text-sm text-[#292522]">
                    {activeBotanical.ritualUse}
                  </p>
                </div>

                <Link
                  to={activeBotanical.linkedCollection}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#343D2F] hover:text-[#A16D4C] transition-colors group"
                >
                  <span>{activeBotanical.linkedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
