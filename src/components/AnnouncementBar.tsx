import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ANNOUNCEMENTS = [
  {
    text: 'Complimentary shipping on eligible orders above ₹2,500',
    cta: 'Discover the world of Ray',
    to: '/collection/skin-care',
  },
  {
    text: 'Botanical essentials formulated for unhurried daily rituals',
    cta: 'Explore Rituals',
    to: '/our-story',
  },
  {
    text: 'Seasonal Gift Edits — Curated keepsake boxes now available',
    cta: 'View Offers',
    to: '/offers',
  },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[index];

  return (
    <div className="bg-[#242B22] text-[#FAF9F5] border-b border-[#343D2F]/60 relative z-50">
      <div className="max-w-[1440px] mx-auto px-4 h-9 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 text-[11px] sm:text-xs tracking-[0.14em] uppercase font-light text-center truncate"
          >
            <span className="text-[#FAF9F5]/90 truncate">{current.text}</span>
            <span className="text-[#D5B99A] hidden sm:inline">|</span>
            <Link
              to={current.to}
              className="hidden sm:inline text-[#D5B99A] hover:text-[#FAF9F5] underline underline-offset-4 decoration-[#D5B99A]/50 transition-colors"
            >
              {current.cta}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
