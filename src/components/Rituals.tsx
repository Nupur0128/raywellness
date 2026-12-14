import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageMaskReveal, Reveal } from './Reveal';

const RITUALS = [
  {
    id: 'morning-glow',
    time: '07:00 AM',
    title: 'Morning Glow',
    subtitle: 'De-puff, hydrate, and prepare skin for daylight.',
    image: '/images/ray-morning.webp',
    to: '/collection/skin-care?ritual=morning-glow',
    colClass: 'lg:col-span-5',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'healthy-hair',
    time: '09:00 AM',
    title: 'Healthy Hair',
    subtitle: 'Slow botanical oiling and gentle herbal cleansing.',
    image: '/images/ray-haircare.webp',
    to: '/collection/hair-care?ritual=healthy-hair',
    colClass: 'lg:col-span-3 lg:mt-20',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'everyday-body',
    time: '06:30 PM',
    title: 'Everyday Body Care',
    subtitle: 'Warm mineral cleansing and velvety botanical moisture.',
    image: '/images/ray-bodycare.webp',
    to: '/collection/body-care?ritual=everyday-body-care',
    colClass: 'lg:col-span-4 lg:-mt-4',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'evening-wellness',
    time: '09:30 PM',
    title: 'Evening Wellness',
    subtitle: 'Ambient stillness, chamomile notes, and restful unwind.',
    image: '/images/ray-evening.webp',
    to: '/collection/wellness?ritual=evening-wellness',
    colClass: 'lg:col-span-6 lg:col-start-4 lg:mt-6',
    aspectClass: 'aspect-[16/10]',
  },
];

export function Rituals() {
  return (
    <section className="py-24 lg:py-32 bg-[#F1EEE4]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Shop by Ritual
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#292522] leading-[1.04]">
              Rhythms From Dawn{' '}
              <span className="italic text-[#343D2F]">to Dusk</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm text-[#77766D] max-w-sm leading-relaxed">
              Curated pairings mapped to the moments of your day—choose the cadence you want to nurture.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-14 md:gap-8 items-start">
          {RITUALS.map((ritual, idx) => (
            <div key={ritual.id} className={ritual.colClass}>
              <ImageMaskReveal delay={idx * 0.08}>
                <Link to={ritual.to} className="group block">
                  <div className={`${ritual.aspectClass} bg-[#E8E4D8] overflow-hidden relative`}>
                    <img
                      src={ritual.image}
                      alt={ritual.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                  <div className="pt-4 flex items-start justify-between gap-4 border-b border-[#292522]/15 pb-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#A16D4C] block mb-1">
                        {ritual.time}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#292522] group-hover:text-[#A16D4C] transition-colors">
                        {ritual.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#77766D] mt-1">
                        {ritual.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#292522] shrink-0 mt-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </ImageMaskReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
