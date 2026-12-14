import { useState } from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { calculateDiscountPercent, formatINR } from '../lib/format';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  return (
    <>
      <article className={`group flex flex-col ${className}`}>
        {/* Image Container with unique card tone & hover swap */}
        <div
          className="relative aspect-[4/5] overflow-hidden border border-[#292522]/8"
          style={{ backgroundColor: product.cardTone }}
        >
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
            />
            <img
              src={product.hoverImage}
              alt={`${product.name} editorial view`}
              loading="lazy"
              className="w-full h-full object-cover absolute inset-0 opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
            />
          </Link>

          {/* Top Left Badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 pointer-events-none">
            {product.offerBadge ? (
              <span className="px-2.5 py-1 bg-[#242B22] text-[#FAF9F5] text-[10px] uppercase tracking-[0.18em]">
                {product.offerBadge}
              </span>
            ) : discount ? (
              <span className="px-2.5 py-1 bg-[#FAF9F5]/92 text-[#343D2F] text-[10px] uppercase tracking-[0.18em]">
                Save {discount}%
              </span>
            ) : null}
          </div>

          {/* Top Right Quick Actions */}
          <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="w-9 h-9 bg-[#FAF9F5]/90 backdrop-blur-sm flex items-center justify-center text-[#292522] hover:text-[#A16D4C] transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${wishlisted ? 'fill-[#A16D4C] text-[#A16D4C]' : ''}`}
                strokeWidth={1.5}
              />
            </button>
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              aria-label={`Quick view ${product.name}`}
              className="w-9 h-9 bg-[#FAF9F5]/90 backdrop-blur-sm flex items-center justify-center text-[#292522] hover:text-[#A16D4C] transition-all lg:opacity-0 lg:group-hover:opacity-100"
            >
              <Eye className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Bottom Add to Bag Bar */}
          <div className="absolute inset-x-3.5 bottom-3.5 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-300">
            <button
              type="button"
              onClick={() => addToCart(product, product.variants[0].id, 1, true)}
              className="w-full py-3 bg-[#FAF9F5]/95 hover:bg-[#343D2F] text-[#292522] hover:text-[#FAF9F5] backdrop-blur-md text-[11px] uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 border border-[#292522]/10"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="pt-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#77766D]">
                {product.categoryLabel}
              </span>
              <span className="text-[10px] text-[#77766D]">
                {product.variants[0]?.label}
              </span>
            </div>
            <Link
              to={`/product/${product.slug}`}
              className="font-serif text-xl sm:text-[22px] text-[#292522] hover:text-[#A16D4C] transition-colors leading-snug block"
            >
              {product.name}
            </Link>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2.5">
            <span className="text-sm font-medium text-[#292522]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#77766D] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </article>

      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </>
  );
}
