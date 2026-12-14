import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CategorySlug } from '../data/categories';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

type FilterTab = 'ALL' | CategorySlug;

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'skin-care', label: 'Skin' },
  { id: 'hair-care', label: 'Hair' },
  { id: 'body-care', label: 'Body' },
  { id: 'wellness', label: 'Wellness' },
];

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => !p.isOfferBundle);
    if (activeTab === 'ALL') return base;
    return base.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const step = Math.min(420, scrollRef.current.clientWidth * 0.8);
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-24 lg:py-28 bg-[#FAF9F5] border-t border-[#D5B99A]/30">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Curated Essentials
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522] mb-3">
              The Art of Everyday Care
            </h2>
            <p className="text-sm sm:text-base text-[#77766D] max-w-md">
              Thoughtfully chosen essentials for your everyday rituals.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter featured products"
              className="flex flex-wrap items-center gap-2"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors border ${
                      active
                        ? 'bg-[#343D2F] text-[#FAF9F5] border-[#343D2F]'
                        : 'bg-transparent text-[#292522] border-[#D5B99A]/60 hover:border-[#292522]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="Scroll products left"
                className="w-10 h-10 border border-[#D5B99A]/70 flex items-center justify-center text-[#292522] hover:bg-[#E8E4D8] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll products right"
                className="w-10 h-10 border border-[#D5B99A]/70 flex items-center justify-center text-[#292522] hover:bg-[#E8E4D8] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Product Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 lg:gap-8 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="w-[78%] sm:w-[46%] md:w-[34%] lg:w-[27%] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
