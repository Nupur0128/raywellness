import { ArrowUpRight, Instagram } from 'lucide-react';
import { ImageMaskReveal, Reveal } from './Reveal';

const GALLERY_ITEMS = [
  {
    src: '/images/ray-morning.webp',
    alt: 'Morning vanity botanical ritual',
    aspect: 'aspect-[3/4]',
    colSpan: 'col-span-6 md:col-span-3',
  },
  {
    src: '/images/ray-ingredients.webp',
    alt: 'Fresh aloe, hibiscus, and botanical herbs',
    aspect: 'aspect-[4/3]',
    colSpan: 'col-span-6 md:col-span-4 md:mt-10',
  },
  {
    src: '/images/ray-bodycare.webp',
    alt: 'Body wash and natural linen textures',
    aspect: 'aspect-[3/4]',
    colSpan: 'col-span-6 md:col-span-2',
  },
  {
    src: '/images/ray-evening.webp',
    alt: 'Candlelit evening wellness oil ritual',
    aspect: 'aspect-[4/5]',
    colSpan: 'col-span-6 md:col-span-3 md:mt-6',
  },
];

export function InstagramGallery() {
  return (
    <section className="py-24 lg:py-28 bg-[#E8E4D8]/65">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] mb-3">
              <Instagram className="w-3.5 h-3.5" />
              <span>@raywellness.in</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
              Your Everyday Dose{' '}
              <span className="italic text-[#343D2F]">of Ray.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#292522] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#343D2F] transition-colors group"
            >
              <span>Follow on Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
          {GALLERY_ITEMS.map((item, idx) => (
            <div key={item.src} className={item.colSpan}>
              <ImageMaskReveal delay={idx * 0.08}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className={`group block relative ${item.aspect} bg-[#E8E4D8] overflow-hidden`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#242B22]/0 group-hover:bg-[#242B22]/25 transition-colors flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-[#FAF9F5] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              </ImageMaskReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
