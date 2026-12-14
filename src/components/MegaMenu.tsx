import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryInfo } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { formatINR } from '../lib/format';

interface MegaMenuProps {
  activeCategory: CategoryInfo | null;
  onClose: () => void;
}

export function MegaMenu({ activeCategory, onClose }: MegaMenuProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {activeCategory && (
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onMouseLeave={onClose}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF9F5]/98 backdrop-blur-md border-b border-[#D5B99A]/40 shadow-[0_24px_60px_-24px_rgba(36,43,34,0.18)] z-40"
        >
          <div className="max-w-[1440px] mx-auto px-8 xl:px-12 py-10 grid grid-cols-12 gap-8 items-start">
            {/* Editorial Category Overview */}
            <div className="col-span-4 pr-6 border-r border-[#E8E4D8]">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#A16D4C] block mb-2">
                Collection {activeCategory.number}
              </span>
              <h3 className="font-serif text-4xl font-light text-[#292522] mb-3">
                {activeCategory.name}
              </h3>
              <p className="text-sm text-[#77766D] leading-relaxed mb-6">
                {activeCategory.description}
              </p>
              <Link
                to={`/collection/${activeCategory.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#343D2F] hover:text-[#A16D4C] transition-colors group"
              >
                <span>Explore {activeCategory.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="mt-6 pt-5 border-t border-[#E8E4D8] flex items-center justify-between text-xs text-[#77766D]">
                <span>Paired Ritual</span>
                <Link
                  to={`/collection/${activeCategory.slug}`}
                  onClick={onClose}
                  className="text-[#292522] hover:text-[#A16D4C] underline underline-offset-4"
                >
                  {activeCategory.featuredRitual}
                </Link>
              </div>
            </div>

            {/* Featured Essentials in Category */}
            <div className="col-span-5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#77766D] block mb-4">
                Featured Essentials
              </span>
              <div className="space-y-4">
                {getProductsByCategory(activeCategory.slug)
                  .slice(0, 3)
                  .map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-4 group p-2 -mx-2 hover:bg-[#F1EEE4] transition-colors"
                    >
                      <div className="w-16 h-20 bg-[#E8E4D8] overflow-hidden shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-lg text-[#292522] group-hover:text-[#A16D4C] transition-colors truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#77766D] truncate mb-1">
                          {product.subtitle}
                        </p>
                        <p className="text-xs font-medium text-[#343D2F]">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Category Campaign Visual */}
            <div className="col-span-3">
              <Link
                to={`/collection/${activeCategory.slug}`}
                onClick={onClose}
                className="block group relative aspect-[4/5] overflow-hidden bg-[#E8E4D8]"
              >
                <img
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242B22]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#FAF9F5]">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5B99A]">
                    Editorial Edit
                  </p>
                  <p className="font-serif text-xl">{activeCategory.tagline}</p>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
