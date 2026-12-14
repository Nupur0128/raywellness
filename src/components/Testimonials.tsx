import { MessageSquarePlus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';

const EXPERIENCE_PILLARS = [
  {
    code: '01',
    title: 'Verified Reviews Only',
    detail:
      'We publish authentic customer notes exclusively from real orders—never fabricated quotes or synthetic star ratings.',
  },
  {
    code: '02',
    title: 'Ritual Reflections',
    detail:
      'Once live orders ship, community reflections on texture, absorption, and scent will appear in this curated slider.',
  },
  {
    code: '03',
    title: 'Share Early Feedback',
    detail:
      'Testing sample formulations or gifting editions? Reach our concierge team directly with your impressions.',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-28 bg-[#FAF9F5] border-y border-[#D5B99A]/30">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Community Notes
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
              Real Stories.{' '}
              <span className="italic text-[#343D2F]">Everyday Rituals.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#292522]/30 text-xs uppercase tracking-[0.2em] text-[#292522] hover:bg-[#E8E4D8] transition-colors"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 text-[#A16D4C]" />
              <span>Share Your Note</span>
            </Link>
          </Reveal>
        </div>

        {/* Horizontal Empty-State Cards (No Fabricated Customer Reviews) */}
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="min-w-[82%] sm:min-w-[46%] lg:min-w-0 lg:flex-1 bg-[#F1EEE4] p-8 sm:p-10 border border-[#D5B99A]/45 flex flex-col justify-between min-h-[250px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs tracking-[0.2em] text-[#A16D4C]">
                  {pillar.code}
                </span>
                <Sparkles className="w-4 h-4 text-[#343D2F]/60" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#292522] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#77766D] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
