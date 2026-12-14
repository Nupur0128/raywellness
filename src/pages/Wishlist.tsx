import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Wishlist() {
  const { wishlistIds, clearWishlist } = useWishlist();
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  useDocumentTitle(
    'Saved Wishlist — RAY WELLNESS',
    'Your saved botanical skincare, haircare, bodycare, and wellness essentials.'
  );

  return (
    <main className="bg-[#F1EEE4] pt-36 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#292522]/15 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
              Personal Edit
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
              Your Saved Rituals ({savedProducts.length})
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs uppercase tracking-[0.18em] text-[#77766D] hover:text-[#292522] underline underline-offset-4"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-[#FAF9F5] p-14 border border-[#D5B99A]/45 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#E8E4D8] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-5 h-5 text-[#A16D4C]" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl text-[#292522] mb-2">
              No saved essentials yet
            </h2>
            <p className="text-sm text-[#77766D] mb-7">
              Tap the heart icon on any Ray formulation to curate your personal botanical shortlist.
            </p>
            <Link
              to="/collection/skin-care"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
