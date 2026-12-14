import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES, CategoryInfo } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../lib/format';
import { MegaMenu } from './MegaMenu';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const prefersReduced = useReducedMotion();

  const { totalItems, openDrawer } = useCart();
  const { wishlistIds } = useWishlist();

  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<CategoryInfo | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHoveredCategory(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const solidHeader = !isHome || isScrolled || Boolean(hoveredCategory) || searchOpen;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: PRODUCTS.slice(0, 4), articles: [] };
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.keyBotanicals.some((b) => b.toLowerCase().includes(q))
      ).slice(0, 6),
      articles: ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 2),
    };
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/collection/skin-care?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header
      onMouseLeave={() => setHoveredCategory(null)}
      className={`fixed top-9 left-0 right-0 z-40 transition-all duration-500 ${
        solidHeader
          ? 'bg-[#F1EEE4]/95 backdrop-blur-md border-b border-[#D5B99A]/35 text-[#292522]'
          : 'bg-gradient-to-b from-[#F1EEE4]/85 via-[#F1EEE4]/40 to-transparent text-[#292522]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 xl:px-12 h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 -ml-2 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search products"
            className="p-2 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="RAY WELLNESS Home"
        >
          <span className="w-2 h-2 rounded-full bg-[#343D2F] group-hover:bg-[#A16D4C] transition-colors" />
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.18em] font-normal text-[#292522] uppercase">
            Ray Wellness
          </span>
        </Link>

        {/* Desktop Primary Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9 text-[12px] uppercase tracking-[0.18em] font-normal"
        >
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/collection/${category.slug}`}
              onMouseEnter={() => setHoveredCategory(category)}
              className={`py-2 relative transition-colors whitespace-nowrap ${
                hoveredCategory?.id === category.id ||
                location.pathname === `/collection/${category.slug}`
                  ? 'text-[#A16D4C]'
                  : 'text-[#292522] hover:text-[#A16D4C]'
              }`}
            >
              {category.name}
            </Link>
          ))}
          <Link
            to="/our-story"
            onMouseEnter={() => setHoveredCategory(null)}
            className={`py-2 transition-colors whitespace-nowrap ${
              location.pathname === '/our-story'
                ? 'text-[#A16D4C]'
                : 'text-[#292522] hover:text-[#A16D4C]'
            }`}
          >
            Our Story
          </Link>
          <Link
            to="/journal"
            onMouseEnter={() => setHoveredCategory(null)}
            className={`py-2 transition-colors whitespace-nowrap ${
              location.pathname.startsWith('/journal')
                ? 'text-[#A16D4C]'
                : 'text-[#292522] hover:text-[#A16D4C]'
            }`}
          >
            Journal
          </Link>
          <Link
            to="/offers"
            onMouseEnter={() => setHoveredCategory(null)}
            className={`py-2 transition-colors whitespace-nowrap ${
              location.pathname === '/offers'
                ? 'text-[#A16D4C]'
                : 'text-[#343D2F] hover:text-[#A16D4C]'
            }`}
          >
            Offers
          </Link>
        </nav>

        {/* Utility Icons */}
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Open Search"
            className="hidden lg:inline-flex p-2 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            aria-label="Member Sanctuary"
            className="hidden sm:inline-flex p-2 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistIds.length} items)`}
            className="relative p-2 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#A16D4C] text-[#FAF9F5] text-[10px] flex items-center justify-center font-medium">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Shopping bag (${totalItems} items)`}
            className="relative p-2 -mr-1 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {totalItems > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#343D2F] text-[#FAF9F5] text-[10px] flex items-center justify-center font-medium">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <MegaMenu
        activeCategory={hoveredCategory}
        onClose={() => setHoveredCategory(null)}
      />

      {/* Search Overlay Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="bg-[#FAF9F5] border-b border-[#D5B99A]/40 shadow-xl"
          >
            <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-8">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-[#292522]/30 pb-3"
              >
                <Search className="w-5 h-5 text-[#77766D]" strokeWidth={1.5} />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search botanicals, serums, hair oils, or journal stories..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#292522] placeholder:text-[#77766D] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 text-[#77766D] hover:text-[#292522]"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766D] mb-4">
                  {searchQuery.trim() ? 'Matching Essentials' : 'Curated Suggestions'}
                </p>

                {searchResults.products.length === 0 ? (
                  <p className="text-sm text-[#77766D] py-4">
                    No botanicals matched “{searchQuery}”. Try searching for aloe, rosemary, vetiver, or serum.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {searchResults.products.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3.5 p-2 hover:bg-[#F1EEE4] transition-colors group"
                      >
                        <div className="w-14 h-16 bg-[#E8E4D8] shrink-0 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-lg text-[#292522] truncate group-hover:text-[#A16D4C]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#77766D]">
                            {product.categoryLabel} · {formatINR(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {searchResults.articles.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#E8E4D8]">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766D] mb-3">
                      From The Ray Journal
                    </p>
                    <div className="flex flex-wrap gap-6">
                      {searchResults.articles.map((article) => (
                        <Link
                          key={article.id}
                          to={`/journal/${article.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="text-sm font-serif text-[#292522] hover:text-[#A16D4C] inline-flex items-center gap-2"
                        >
                          <span>{article.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#242B22]/40 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-sm h-full bg-[#F1EEE4] text-[#292522] flex flex-col overflow-y-auto"
            >
              <div className="px-6 h-20 flex items-center justify-between border-b border-[#D5B99A]/40">
                <span className="font-serif text-xl tracking-[0.18em] uppercase">
                  Ray Wellness
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="p-2 -mr-2 text-[#292522]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-8 flex-1 space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#77766D] mb-4">
                    Collections
                  </p>
                  <div className="space-y-3">
                    {CATEGORIES.map((category) => (
                      <Link
                        key={category.id}
                        to={`/collection/${category.slug}`}
                        className="flex items-center justify-between py-2 border-b border-[#E8E4D8] group"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs text-[#A16D4C] font-mono">
                            {category.number}
                          </span>
                          <span className="font-serif text-2xl group-hover:text-[#A16D4C] transition-colors">
                            {category.name}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#77766D]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#77766D] mb-3">
                    Explore Ray
                  </p>
                  <Link
                    to="/offers"
                    className="block font-serif text-2xl py-1 hover:text-[#A16D4C]"
                  >
                    Seasonal Offers &amp; Gifts
                  </Link>
                  <Link
                    to="/our-story"
                    className="block font-serif text-2xl py-1 hover:text-[#A16D4C]"
                  >
                    Our Story
                  </Link>
                  <Link
                    to="/journal"
                    className="block font-serif text-2xl py-1 hover:text-[#A16D4C]"
                  >
                    The Ray Journal
                  </Link>
                  <Link
                    to="/contact"
                    className="block font-serif text-2xl py-1 hover:text-[#A16D4C]"
                  >
                    Contact &amp; Care
                  </Link>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-3">
                  <Link
                    to="/wishlist"
                    className="flex items-center justify-center gap-2 py-3 border border-[#292522]/25 text-xs uppercase tracking-[0.16em]"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Wishlist ({wishlistIds.length})</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="flex items-center justify-center gap-2 py-3 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.16em]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Bag ({totalItems})</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Account Sanctuary Modal (Transparent Preview State) */}
      <AnimatePresence>
        {accountOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAccountOpen(false)}
            className="fixed inset-0 z-50 bg-[#242B22]/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF9F5] max-w-md w-full p-8 border border-[#D5B99A]/40 relative"
            >
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account modal"
                className="absolute top-5 right-5 p-1 text-[#77766D] hover:text-[#292522]"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-[#A16D4C] text-xs uppercase tracking-[0.2em] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ray Member Sanctuary</span>
              </div>
              <h3 className="font-serif text-3xl text-[#292522] mb-3">
                Guest Experience Active
              </h3>
              <p className="text-sm text-[#77766D] leading-relaxed mb-6">
                Your shopping bag and saved wishlist rituals are automatically preserved in your browser. Customer sign-in and order tracking will connect here once backend authentication is configured.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  to="/wishlist"
                  onClick={() => setAccountOpen(false)}
                  className="w-full py-3 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] text-center hover:bg-[#242B22] transition-colors"
                >
                  View Saved Wishlist ({wishlistIds.length})
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setAccountOpen(false)}
                  className="w-full py-3 border border-[#292522]/25 text-[#292522] text-xs uppercase tracking-[0.2em] text-center hover:bg-[#E8E4D8] transition-colors"
                >
                  Review Shopping Bag ({totalItems})
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
