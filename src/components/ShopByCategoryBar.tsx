import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { Reveal } from './Reveal';

const CATEGORY_LABELS: Record<string, string> = {
  'skin-care': 'Skincare',
  'hair-care': 'Haircare',
  'body-care': 'Bodycare',
  wellness: 'Wellness',
};

export function ShopByCategoryBar() {
  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F5] border-t border-[#D5B99A]/30"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 xl:px-12">
        {/* Centered Header matching reference layout */}
        <Reveal className="text-center mb-12 sm:mb-14">
          <span className="block text-[11px] uppercase tracking-[0.32em] text-[#77766D] mb-2.5">
            Shop By
          </span>
          <h2
            id="shop-by-category-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[44px] tracking-[0.08em] uppercase font-medium text-[#292522]"
          >
            Categor
            <span className="italic font-light text-[#A16D4C]">y</span>
          </h2>
        </Reveal>

        {/* 4 Circular Category Portals */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 items-start justify-items-center">
          {CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.07} className="w-full max-w-[230px]">
              <Link
                to={`/collection/${category.slug}`}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-full overflow-hidden bg-[#E8E4D8] border border-[#D5B99A]/40 shadow-[0_18px_40px_-18px_rgba(36,43,34,0.22)] group-hover:shadow-[0_24px_50px_-16px_rgba(52,61,47,0.32)] group-hover:border-[#343D2F]/50 transition-all duration-500">
                  <img
                    src={category.image}
                    alt={CATEGORY_LABELS[category.slug] ?? category.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700 ease-out"
                  />
                </div>
                <span className="mt-5 font-serif text-lg sm:text-xl text-[#292522] group-hover:text-[#A16D4C] transition-colors tracking-wide">
                  {CATEGORY_LABELS[category.slug] ?? category.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
