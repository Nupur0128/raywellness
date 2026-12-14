import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CategorySlug, getCategoryBySlug } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../lib/format';
import { Reveal } from '../components/Reveal';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = getCategoryBySlug(slug) ?? CATEGORIES[0];
  const initialQuery = searchParams.get('q') ?? '';
  const initialRitual = searchParams.get('ritual') ?? 'all';

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [ritualFilter, setRitualFilter] = useState(initialRitual);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') ?? '');
    setRitualFilter(searchParams.get('ritual') ?? 'all');
    setVisibleCount(6);
  }, [slug, searchParams]);

  useDocumentTitle(
    `${category.name} — RAY WELLNESS`,
    category.description
  );

  const categoryProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.keyBotanicals.some((b) => b.toLowerCase().includes(q)) ||
          p.categoryLabel.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      } else {
        if (p.category !== (category.slug as CategorySlug)) return false;
      }

      if (ritualFilter !== 'all' && p.ritualTag !== ritualFilter) {
        return false;
      }

      if (p.price > maxPrice) {
        return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [category.slug, searchTerm, ritualFilter, maxPrice, sortBy]);

  const displayedProducts = categoryProducts.slice(0, visibleCount);

  const clearFilters = () => {
    setSearchTerm('');
    setRitualFilter('all');
    setMaxPrice(5000);
    setSortBy('featured');
    setSearchParams({});
  };

  /* Four distinct editorial banner compositions per collection */
  const renderUniqueBanner = () => {
    if (category.slug === 'skin-care') {
      return (
        <section className="bg-[#E8E4D8] pt-36 pb-16 lg:pt-40 lg:pb-24 border-b border-[#D5B99A]/40">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#A16D4C]">
                Collection {category.number}
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-[#292522] leading-[0.98]">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-[#77766D] max-w-lg leading-relaxed font-light">
                {category.editorialIntro}
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 aspect-[4/5] overflow-hidden bg-[#F1EEE4]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 aspect-[3/4] overflow-hidden bg-[#F1EEE4]">
                <img
                  src={category.secondaryImage}
                  alt={`${category.name} morning ritual`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (category.slug === 'hair-care') {
      return (
        <section className="bg-[#343D2F] text-[#FAF9F5] pt-36 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[3/4] overflow-hidden bg-[#242B22]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-8 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D5B99A]">
                Collection {category.number} · Herbal Infusion
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light leading-[0.98]">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-[#FAF9F5]/80 max-w-xl leading-relaxed font-light">
                {category.editorialIntro}
              </p>
              <div className="pt-4 border-t border-[#FAF9F5]/15 flex flex-wrap gap-8 text-xs uppercase tracking-[0.2em] text-[#D5B99A]">
                <span>Rosemary Leaf</span>
                <span>Hibiscus Petals</span>
                <span>Cold-Pressed Oils</span>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (category.slug === 'body-care') {
      return (
        <section className="bg-[#FAF9F5] pt-36 pb-16 lg:pt-40 lg:pb-24 border-b border-[#D5B99A]/40">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
            <div className="max-w-3xl mb-12 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#A16D4C]">
                Collection {category.number} · Tactile Restoration
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-[#292522] leading-[0.98]">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-[#77766D] leading-relaxed font-light">
                {category.editorialIntro}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-8 aspect-[16/9] overflow-hidden bg-[#E8E4D8]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-4 bg-[#D5B99A]/35 p-8 flex flex-col justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#343D2F]">
                  Daily Bathing Edit
                </span>
                <p className="font-serif text-2xl text-[#292522] leading-snug">
                  “Soft textures and earthy botanicals formulated for unhurried evening showers.”
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }

    /* 04. Wellness */
    return (
      <section className="relative bg-[#242B22] text-[#FAF9F5] pt-40 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#242B22] via-[#242B22]/80 to-[#242B22]/40" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
          <div className="max-w-2xl space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D5B99A]">
              Collection {category.number} · Inner Sanctuary
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light leading-[0.98]">
              {category.name}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF9F5]/85 leading-relaxed font-light">
              {category.editorialIntro}
            </p>
          </div>
        </div>
      </section>
    );
  };

  return (
    <main className="bg-[#F1EEE4] min-h-screen">
      {renderUniqueBanner()}

      {/* Category Switcher + Controls */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
          {/* Quick Category Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#292522]/12">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/collection/${cat.slug}`}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors ${
                    cat.slug === category.slug && !searchTerm
                      ? 'bg-[#343D2F] text-[#FAF9F5] border-[#343D2F]'
                      : 'bg-transparent text-[#292522] border-[#D5B99A]/60 hover:border-[#292522]'
                  }`}
                >
                  {cat.number}. {cat.name}
                </Link>
              ))}
            </div>

            <p className="text-xs uppercase tracking-[0.18em] text-[#77766D]">
              Showing {displayedProducts.length} of {categoryProducts.length} rituals
            </p>
          </div>

          {/* Search, Price Range, Ritual & Sorting Bar */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-[#292522]/10 mb-12">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#77766D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search across Ray products..."
                className="w-full pl-10 pr-8 py-2.5 bg-[#FAF9F5] border border-[#D5B99A]/60 text-sm text-[#292522] placeholder:text-[#77766D] focus:outline-none focus:border-[#343D2F]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#77766D] hover:text-[#292522]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3 flex items-center gap-3">
              <SlidersHorizontal className="w-4 h-4 text-[#77766D] shrink-0" />
              <div className="flex-1">
                <label
                  htmlFor="price-range"
                  className="block text-[10px] uppercase tracking-[0.16em] text-[#77766D]"
                >
                  Max Price: {formatINR(maxPrice)}
                </label>
                <input
                  id="price-range"
                  type="range"
                  min={1000}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#343D2F]"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by ritual"
                value={ritualFilter}
                onChange={(e) => setRitualFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-[#FAF9F5] border border-[#D5B99A]/60 text-xs uppercase tracking-[0.14em] text-[#292522] focus:outline-none"
              >
                <option value="all">All Rituals</option>
                <option value="morning-glow">Morning Glow</option>
                <option value="healthy-hair">Healthy Hair</option>
                <option value="everyday-body-care">Everyday Body</option>
                <option value="evening-wellness">Evening Wellness</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full py-2.5 px-3 bg-[#FAF9F5] border border-[#D5B99A]/60 text-xs uppercase tracking-[0.14em] text-[#292522] focus:outline-none"
              >
                <option value="featured">Sort: Editorial Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetical: A–Z</option>
              </select>
            </div>
          </div>

          {/* Product Listing */}
          {displayedProducts.length === 0 ? (
            <div className="bg-[#FAF9F5] p-12 text-center border border-[#D5B99A]/40 max-w-xl mx-auto">
              <p className="font-serif text-3xl text-[#292522] mb-2">
                No matching formulations found
              </p>
              <p className="text-sm text-[#77766D] mb-6">
                Adjust your price ceiling, search term, or ritual filter to explore more essentials.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-3 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </Reveal>
          )}

          {/* Load More */}
          {visibleCount < categoryProducts.length && (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-8 py-4 border border-[#292522]/35 text-xs uppercase tracking-[0.22em] text-[#292522] hover:bg-[#E8E4D8] transition-colors"
              >
                Load More Essentials
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
