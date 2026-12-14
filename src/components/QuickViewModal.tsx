import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { calculateDiscountPercent, formatINR } from '../lib/format';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product?.variants[0]?.id
  );

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const discount = calculateDiscountPercent(
    activeVariant.price,
    activeVariant.originalPrice
  );
  const wishlisted = isWishlisted(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#242B22]/55 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FAF9F5] max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-[#D5B99A]/40 relative"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 p-2 bg-[#FAF9F5]/90 text-[#292522] hover:text-[#A16D4C] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="aspect-[4/5] bg-[#E8E4D8] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A16D4C] mb-2">
                {product.categoryLabel}
              </p>
              <h3 className="font-serif text-3xl text-[#292522] leading-tight mb-2">
                {product.name}
              </h3>
              <p className="text-xs text-[#77766D] mb-4">{product.subtitle}</p>

              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-xl font-medium text-[#292522]">
                  {formatINR(activeVariant.price)}
                </span>
                {activeVariant.originalPrice && (
                  <span className="text-sm text-[#77766D] line-through">
                    {formatINR(activeVariant.originalPrice)}
                  </span>
                )}
                {discount && (
                  <span className="text-[11px] uppercase tracking-[0.14em] px-2 py-0.5 bg-[#343D2F] text-[#FAF9F5]">
                    {discount}% Off
                  </span>
                )}
              </div>

              <p className="text-sm text-[#292522]/85 leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Variants */}
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#77766D]">
                  Select Format
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3.5 py-2 text-xs border transition-colors ${
                          active
                            ? 'border-[#343D2F] bg-[#343D2F] text-[#FAF9F5]'
                            : 'border-[#D5B99A]/60 text-[#292522] hover:border-[#343D2F]'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, activeVariant.id, 1, true);
                    onClose();
                  }}
                  className="flex-1 py-3.5 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`px-4 border transition-colors ${
                    wishlisted
                      ? 'border-[#A16D4C] bg-[#A16D4C]/10 text-[#A16D4C]'
                      : 'border-[#D5B99A]/60 text-[#292522] hover:border-[#292522]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#A16D4C]' : ''}`} />
                </button>
              </div>
              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#77766D] hover:text-[#292522] transition-colors"
              >
                <span>View Full Ritual Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
