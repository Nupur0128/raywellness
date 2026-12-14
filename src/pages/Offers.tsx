import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ImageMaskReveal, Reveal } from '../components/Reveal';

export function Offers() {
  useDocumentTitle(
    'Special Offers & Gift Sets — RAY WELLNESS',
    'Explore curated botanical gift boxes and seasonal savings at RAY WELLNESS.'
  );

  const bundles = PRODUCTS.filter((p) => p.isOfferBundle);
  const discountedSingles = PRODUCTS.filter(
    (p) => !p.isOfferBundle && p.originalPrice && p.originalPrice > p.price
  );

  return (
    <main className="bg-[#F1EEE4]">
      {/* Dark Botanical Offer Header */}
      <section className="bg-[#343D2F] text-[#FAF9F5] pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D5B99A] block mb-3">
                Curated Edits &amp; Gifting
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-[66px] font-light leading-[0.98]">
                A Little More Love.
                <br />
                <span className="italic text-[#D5B99A]">A Little Less Price.</span>
              </h1>
              <p className="text-base text-[#FAF9F5]/80 max-w-lg leading-relaxed font-light mt-4">
                Thoughtfully paired botanical gift sets and seasonal savings—wrapped in natural linen presentation for effortless gifting.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <ImageMaskReveal>
              <div className="aspect-[16/10] overflow-hidden bg-[#242B22]">
                <img
                  src="/images/ray-offers.webp"
                  alt="Ray Wellness gift sets with ribbons and botanicals"
                  className="w-full h-full object-cover"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </section>

      {/* Gift Bundles */}
      <section className="py-20 max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
            Keepsake Gift Boxes
          </span>
          <h2 className="font-serif text-4xl font-light text-[#292522]">
            Curated Ritual Bundles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          {bundles.map((bundle) => (
            <ProductCard key={bundle.id} product={bundle} />
          ))}
        </div>

        {/* Individual Promotional Items */}
        <div className="pt-16 border-t border-[#292522]/15">
          <div className="mb-12">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
              Seasonal Value
            </span>
            <h2 className="font-serif text-4xl font-light text-[#292522]">
              Special Edition Savings
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {discountedSingles.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
