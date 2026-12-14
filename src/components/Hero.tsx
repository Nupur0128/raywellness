import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 70]);
  const floatY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -45]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-[96vh] bg-[#F1EEE4] pt-28 pb-14 lg:pb-20 overflow-hidden flex items-center"
    >
      {/* Subtle Architectural Editorial Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12"
      >
        <div className="h-full border-x border-[#292522]/6 relative">
          <div className="hidden lg:block absolute top-0 bottom-0 left-[38%] w-px bg-[#292522]/6" />
        </div>
      </div>

      {/* Left Vertical Margin Label */}
      <div
        aria-hidden="true"
        className="hidden xl:flex absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-[#77766D]"
      >
        <span>Ray Wellness</span>
        <span className="w-8 h-px bg-[#D5B99A]" />
        <span>Botanical Studio</span>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left & Overlapping Editorial Typography */}
          <div className="lg:col-span-6 xl:col-span-5 relative z-20 lg:pr-4">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-[#A16D4C]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C]">
                Botanical Care · Edition 01
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(2.85rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.02em] font-light text-[#292522] lg:w-[125%]"
            >
              Nature, Nurtured.
              <br />
              <span className="italic font-light text-[#343D2F]">
                Beauty, Rediscovered.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-base sm:text-lg text-[#292522]/80 max-w-md leading-relaxed font-light"
            >
              Discover everyday beauty and wellness rituals inspired by nature.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/collection/skin-care"
                className="px-8 py-4 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#242B22] transition-colors inline-flex items-center gap-3 group"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/our-story"
                className="px-7 py-4 border border-[#292522]/30 text-[#292522] text-xs uppercase tracking-[0.22em] hover:bg-[#E8E4D8] transition-colors"
              >
                Our Story
              </Link>
            </motion.div>

            {/* Bottom Scroll Cue */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="hidden lg:flex items-center gap-3 mt-16 text-[11px] uppercase tracking-[0.24em] text-[#77766D]"
            >
              <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#A16D4C]" />
              <span>Scroll to enter the ritual</span>
            </motion.div>
          </div>

          {/* Right & Center Asymmetrical Campaign Composition */}
          <div className="lg:col-span-6 xl:col-span-7 relative">
            <motion.div
              style={{ y: imageY }}
              initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/11] overflow-hidden bg-[#E8E4D8] shadow-[0_32px_80px_-28px_rgba(36,43,34,0.2)]"
            >
              <img
                src="/images/ray-hero.webp"
                alt="Luxury amber botanical skincare dropper bottles surrounded by fresh aloe vera leaves in morning sunlight"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242B22]/15 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Editorial Botanical Note */}
            <motion.div
              style={{ y: floatY }}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute -bottom-7 left-6 lg:-left-10 bg-[#FAF9F5]/95 backdrop-blur-md border border-[#D5B99A]/50 px-6 py-5 max-w-[260px] shadow-lg"
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#A16D4C] mb-1.5">
                Botanical Formulation
              </p>
              <p className="font-serif text-lg leading-snug text-[#292522]">
                Rooted in aloe, hibiscus, rosemary &amp; calm natural oils.
              </p>
            </motion.div>

            {/* Small Right-Top Vertical Tag */}
            <div
              aria-hidden="true"
              className="hidden md:flex absolute -top-6 right-4 items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#77766D]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#343D2F]" />
              <span>raywellness.in</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
