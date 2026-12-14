import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';

export function OurStorySection() {
  return (
    <section className="relative min-h-[78vh] flex items-end bg-[#242B22] text-[#FAF9F5] overflow-hidden">
      {/* Full-Bleed Storytelling Image */}
      <img
        src="/images/ray-story.webp"
        alt="Hands arranging fresh botanical ingredients alongside amber skincare vessels in warm sunlight"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#242B22] via-[#242B22]/55 to-[#242B22]/25" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 py-20 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D5B99A] block mb-4">
                Our Approach &amp; Journey
              </span>
              <h2 className="font-serif text-4xl sm:text-6xl xl:text-[68px] leading-[0.98] font-light">
                Closer to Nature.
                <br />
                <span className="italic text-[#D5B99A]">Closer to Yourself.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#FAF9F5]/85 leading-relaxed font-light">
                Every Ray formulation begins with quiet restraint: choosing purposeful plant oils, gentle floral waters, and time-honoured herbs without unnecessary fillers. Our journey is guided by the belief that daily care should restore both skin and stillness.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-3 px-8 py-4 border border-[#FAF9F5]/45 text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#FAF9F5] hover:text-[#242B22] transition-colors group"
              >
                <span>Discover More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
