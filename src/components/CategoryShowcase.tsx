import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { ImageMaskReveal, Reveal } from './Reveal';

export function CategoryShowcase() {
  const [skin, hair, body, wellness] = CATEGORIES;

  return (
    <section className="py-24 lg:py-32 bg-[#F1EEE4] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Four Worlds of Care
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#292522] leading-[1.04]">
              Discover Your World
              <br />
              <span className="italic text-[#343D2F]">of Wellness</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm sm:text-base text-[#77766D] max-w-sm leading-relaxed">
              Four distinct botanical collections composed around daily nourishment—from dawn skincare to restorative evening stillness.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-8 lg:gap-x-12 items-start">
          {/* 01. Skin Care — Large Anchor */}
          <div className="md:col-span-7">
            <ImageMaskReveal>
              <Link to={`/collection/${skin.slug}`} className="group block relative">
                <div className="aspect-[4/5] sm:aspect-[10/11] bg-[#E8E4D8] overflow-hidden">
                  <img
                    src={skin.image}
                    alt={skin.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="mt-5 md:mt-0 md:absolute md:-bottom-8 md:right-8 bg-[#FAF9F5] p-6 sm:p-7 max-w-sm border border-[#D5B99A]/40 shadow-sm">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-xs text-[#A16D4C] tracking-[0.2em]">
                      {skin.number}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#292522] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#292522] mb-1.5">
                    {skin.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#77766D] leading-relaxed">
                    {skin.tagline}
                  </p>
                </div>
              </Link>
            </ImageMaskReveal>
          </div>

          {/* 02. Hair Care — Offset Medium Vertical */}
          <div className="md:col-span-5 md:mt-24">
            <ImageMaskReveal delay={0.12}>
              <Link to={`/collection/${hair.slug}`} className="group block relative">
                <div className="aspect-[3/4] bg-[#343D2F] overflow-hidden">
                  <img
                    src={hair.image}
                    alt={hair.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="pt-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-mono text-xs text-[#A16D4C] tracking-[0.2em]">
                        {hair.number}
                      </span>
                      <span className="w-6 h-px bg-[#D5B99A]" />
                    </div>
                    <h3 className="font-serif text-3xl text-[#292522] group-hover:text-[#A16D4C] transition-colors">
                      {hair.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77766D] mt-1 max-w-xs">
                      {hair.tagline}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#292522] shrink-0 mt-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </ImageMaskReveal>
          </div>

          {/* 03. Body Care — Medium Compact Editorial */}
          <div className="md:col-span-5 md:mt-8">
            <ImageMaskReveal delay={0.08}>
              <Link to={`/collection/${body.slug}`} className="group block relative">
                <div className="aspect-[4/4] sm:aspect-[5/5] bg-[#E8E4D8] overflow-hidden">
                  <img
                    src={body.image}
                    alt={body.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="pt-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="font-mono text-xs text-[#A16D4C] tracking-[0.2em]">
                        {body.number}
                      </span>
                      <span className="w-6 h-px bg-[#D5B99A]" />
                    </div>
                    <h3 className="font-serif text-3xl text-[#292522] group-hover:text-[#A16D4C] transition-colors">
                      {body.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77766D] mt-1 max-w-xs">
                      {body.tagline}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#292522] shrink-0 mt-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            </ImageMaskReveal>
          </div>

          {/* 04. Wellness — Wide Dramatic Anchor */}
          <div className="md:col-span-7 md:-mt-6">
            <ImageMaskReveal delay={0.16}>
              <Link to={`/collection/${wellness.slug}`} className="group block relative">
                <div className="aspect-[4/5] md:aspect-[6/5] bg-[#242B22] overflow-hidden">
                  <img
                    src={wellness.image}
                    alt={wellness.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#242B22]/75 via-[#242B22]/15 to-transparent" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 text-[#FAF9F5] flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#D5B99A] tracking-[0.22em] block mb-2">
                      {wellness.number} · SANCTUARY
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-light">
                      {wellness.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FAF9F5]/80 mt-1.5 max-w-md">
                      {wellness.tagline}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-[#FAF9F5]/40 flex items-center justify-center shrink-0 group-hover:bg-[#FAF9F5] group-hover:text-[#242B22] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
