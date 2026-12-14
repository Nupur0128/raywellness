import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ImageMaskReveal, Reveal } from '../components/Reveal';

const VALUES = [
  {
    number: '01',
    title: 'Botanical Honesty',
    description:
      'Every formulation centers purposeful plant extracts, floral hydrosols, and cold-pressed oils—selected for skin compatibility and sensory quiet.',
  },
  {
    number: '02',
    title: 'Unhurried Cadence',
    description:
      'We design essentials for slow moments at dawn and dusk, turning automatic personal care into an intentional daily pause.',
  },
  {
    number: '03',
    title: 'Thoughtful Vessels',
    description:
      'Amber and frosted glass silhouettes chosen to preserve delicate botanicals while bringing calm sculptural beauty to your shelf.',
  },
];

export function OurStory() {
  useDocumentTitle(
    'Our Story — RAY WELLNESS',
    'Discover the philosophy, botanical approach, and quiet ritual ethos behind RAY WELLNESS.'
  );

  return (
    <main className="bg-[#F1EEE4] pt-32 pb-24">
      {/* Editorial Intro */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 pb-20">
        <div className="max-w-4xl space-y-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Brand Story · raywellness.in
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-[#292522] leading-[0.98]">
              Closer to Nature.
              <br />
              <span className="italic text-[#343D2F]">Closer to Yourself.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-base sm:text-xl text-[#77766D] leading-relaxed font-light max-w-2xl">
              Ray Wellness began with a simple observation: modern beauty grew louder while the skin asked for quiet. We set out to build an Indian botanical house rooted in calm formulation, tactile pleasure, and timeless ritual.
            </p>
          </Reveal>
        </div>

        <ImageMaskReveal className="mt-14">
          <div className="aspect-[16/9] bg-[#E8E4D8] overflow-hidden">
            <img
              src="/images/ray-story.webp"
              alt="Ray Wellness botanical story studio composition"
              className="w-full h-full object-cover"
            />
          </div>
        </ImageMaskReveal>
      </section>

      {/* Split Storytelling Section */}
      <section className="bg-[#FAF9F5] py-20 lg:py-28 border-y border-[#D5B99A]/30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <ImageMaskReveal>
              <div className="aspect-[3/4] bg-[#E8E4D8] overflow-hidden">
                <img
                  src="/images/ray-evening.webp"
                  alt="Warm ambient evening wellness ritual"
                  className="w-full h-full object-cover"
                />
              </div>
            </ImageMaskReveal>
          </div>
          <div className="lg:col-span-7 lg:pl-8 space-y-6">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
                Our Philosophy
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522] leading-[1.06]">
                Beauty is not just what you see. It&apos;s how you feel.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-[#77766D] leading-relaxed">
                Whether pressing three drops of aloe serum into damp morning skin or warming rosemary-steeped oil before a quiet Sunday wash, Ray treats care as nourishment rather than correction.
              </p>
              <p className="text-base text-[#77766D] leading-relaxed mt-4">
                Every collection—Skin Care, Hair Care, Body Care, and Wellness—is designed to layer gently without cluttering your shelf or overwhelming sensitive skin.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <Reveal>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522] mb-12">
            Three Guiding Principles
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((val) => (
            <div
              key={val.number}
              className="bg-[#FAF9F5] p-8 sm:p-10 border border-[#D5B99A]/45 space-y-4"
            >
              <span className="font-mono text-xs text-[#A16D4C] tracking-[0.22em]">
                {val.number}
              </span>
              <h3 className="font-serif text-3xl text-[#292522]">{val.title}</h3>
              <p className="text-sm text-[#77766D] leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/collection/skin-care"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#242B22] transition-colors group"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}
