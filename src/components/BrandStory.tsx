import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageMaskReveal, Reveal } from './Reveal';

export function BrandStory() {
  return (
    <section className="py-20 lg:py-32 bg-[#FAF9F5] border-y border-[#D5B99A]/25">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Image Column */}
          <div className="lg:col-span-6">
            <ImageMaskReveal className="relative">
              <div className="aspect-[4/5] sm:aspect-[5/6] overflow-hidden bg-[#E8E4D8]">
                <img
                  src="/images/ray-morning.webp"
                  alt="Morning vanity ritual with glass skincare essentials and natural flowers"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
              <div className="hidden sm:block absolute -right-6 -bottom-6 bg-[#343D2F] text-[#FAF9F5] px-6 py-5 max-w-[220px]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5B99A] mb-1">
                  Philosophy
                </p>
                <p className="font-serif text-lg leading-snug">
                  Unhurried daily care for skin, hair, and quiet rest.
                </p>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Right Typography Column */}
          <div className="lg:col-span-6 lg:pl-8 space-y-8">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-4">
                The Ray Philosophy
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl xl:text-[56px] leading-[1.04] font-light text-[#292522]">
                Beauty is not just what you see.{' '}
                <span className="italic text-[#343D2F]">It&apos;s how you feel.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="text-base sm:text-lg text-[#77766D] leading-relaxed max-w-xl font-light">
                Ray Wellness was conceived as an antidote to rushed routines. We craft botanical skincare, haircare, bodycare, and restorative home essentials that transform ordinary moments at the vanity into grounded sensory pauses.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#E8E4D8]">
                <div>
                  <p className="font-serif text-2xl text-[#292522] mb-1">
                    Botanical First
                  </p>
                  <p className="text-xs text-[#77766D] leading-relaxed">
                    Anchored in cold-pressed oils, floral hydrosols, and plant extracts.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#292522] mb-1">
                    Quiet Rituals
                  </p>
                  <p className="text-xs text-[#77766D] leading-relaxed">
                    Thoughtful textures and gentle aromas crafted for daily calm.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#292522] hover:text-[#A16D4C] border-b border-[#292522]/40 hover:border-[#A16D4C] pb-2 transition-colors group"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
