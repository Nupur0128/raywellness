import { ArrowRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { formatINR } from '../lib/format';
import { ImageMaskReveal, Reveal } from './Reveal';

export function Offers() {
  const { addToCart } = useCart();
  const offerBundles = PRODUCTS.filter((p) => p.isOfferBundle);

  return (
    <section className="py-24 lg:py-32 bg-[#343D2F] text-[#FAF9F5] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Offer Copy + Bundle List */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-[#D5B99A]">
                <Gift className="w-3.5 h-3.5" />
                <span>Seasonal Gifting &amp; Value Edits</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl xl:text-[54px] font-light leading-[1.04] mt-4">
                A Little More Love.
                <br />
                <span className="italic text-[#D5B99A]">A Little Less Price.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#FAF9F5]/80 leading-relaxed font-light">
                Curated gift boxes and ritual pairings dressed in natural linen-textured presentation—designed for unhurried gifting or a gentle personal retreat.
              </p>
            </Reveal>

            {/* Bundle Quick List */}
            <div className="space-y-4 pt-2">
              {offerBundles.map((bundle) => (
                <div
                  key={bundle.id}
                  className="p-5 bg-[#242B22]/75 border border-[#FAF9F5]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      {bundle.offerBadge && (
                        <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#A16D4C] text-[#FAF9F5]">
                          {bundle.offerBadge}
                        </span>
                      )}
                      <span className="text-xs text-[#D5B99A]">
                        {bundle.variants[0]?.label}
                      </span>
                    </div>
                    <Link
                      to={`/product/${bundle.slug}`}
                      className="font-serif text-2xl text-[#FAF9F5] hover:text-[#D5B99A] transition-colors"
                    >
                      {bundle.name}
                    </Link>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="text-sm font-medium">
                        {formatINR(bundle.price)}
                      </span>
                      {bundle.originalPrice && (
                        <span className="text-xs text-[#FAF9F5]/50 line-through">
                          {formatINR(bundle.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(bundle, bundle.variants[0]?.id, 1, true)}
                    className="px-5 py-2.5 border border-[#D5B99A]/60 text-[11px] uppercase tracking-[0.18em] text-[#FAF9F5] hover:bg-[#FAF9F5] hover:text-[#242B22] transition-colors shrink-0"
                  >
                    Add Gift Set
                  </button>
                </div>
              ))}
            </div>

            <Reveal delay={0.15}>
              <Link
                to="/offers"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#FAF9F5] text-[#242B22] text-xs uppercase tracking-[0.22em] hover:bg-[#D5B99A] transition-colors group"
              >
                <span>Shop Offers</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>

          {/* Right Large Editorial Gift Campaign Image */}
          <div className="lg:col-span-7">
            <ImageMaskReveal className="relative">
              <div className="aspect-[16/11] overflow-hidden bg-[#242B22]">
                <img
                  src="/images/ray-offers.webp"
                  alt="Curated botanical gift set boxes with silk ribbons and amber skincare vessels"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#FAF9F5]/65 tracking-[0.14em] uppercase">
                <span>Keepsake Presentation</span>
                <span>Complimentary Gift Ribbon</span>
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
