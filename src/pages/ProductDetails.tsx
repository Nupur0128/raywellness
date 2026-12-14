import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { calculateDiscountPercent, formatINR } from '../lib/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProductCard } from '../components/ProductCard';

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug) ?? PRODUCTS[0];

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(product.gallery[0] ?? product.image);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('benefits');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [buyNowNotice, setBuyNowNotice] = useState(false);

  const purchaseBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedImage(product.gallery[0] ?? product.image);
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setBuyNowNotice(false);
  }, [product]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (purchaseBoxRef.current) {
      observer.observe(purchaseBoxRef.current);
    }

    return () => observer.disconnect();
  }, [product]);

  useDocumentTitle(`${product.name} — RAY WELLNESS`, product.description);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const discount = calculateDiscountPercent(
    activeVariant.price,
    activeVariant.originalPrice
  );
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) =>
          a.category === product.category && b.category !== product.category ? -1 : 1
        )
        .slice(0, 3),
    [product]
  );

  const accordionItems = [
    {
      id: 'benefits',
      title: 'Key Benefits',
      content: (
        <ul className="space-y-2 text-sm text-[#292522]/85 list-disc pl-5">
          {product.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'ingredients',
      title: 'Botanicals & Ingredient Transparency',
      content: (
        <div className="space-y-3 text-sm text-[#292522]/85">
          <div className="flex flex-wrap gap-2">
            {product.keyBotanicals.map((botanical) => (
              <span
                key={botanical}
                className="px-3 py-1 bg-[#E8E4D8] text-xs text-[#292522]"
              >
                {botanical}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#77766D] leading-relaxed">
            {product.ingredientsNote}
          </p>
        </div>
      ),
    },
    {
      id: 'howto',
      title: 'How to Use',
      content: <p className="text-sm text-[#292522]/85 leading-relaxed">{product.howToUse}</p>,
    },
    {
      id: 'shipping',
      title: 'Shipping & Presentation',
      content: (
        <p className="text-sm text-[#292522]/85 leading-relaxed">
          {product.shippingNote}
        </p>
      ),
    },
  ];

  return (
    <main className="bg-[#F1EEE4] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs uppercase tracking-[0.18em] text-[#77766D] mb-8 flex items-center gap-2 flex-wrap"
        >
          <Link to="/" className="hover:text-[#292522]">
            Home
          </Link>
          <span>/</span>
          <Link to={`/collection/${product.category}`} className="hover:text-[#292522]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#292522]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/5] sm:aspect-[10/11] bg-[#E8E4D8] overflow-hidden">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`aspect-square overflow-hidden border transition-all ${
                    selectedImage === imgUrl
                      ? 'border-[#343D2F] ring-1 ring-[#343D2F]'
                      : 'border-[#D5B99A]/40 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Purchase Details */}
          <div className="lg:col-span-5 space-y-7">
            <div ref={purchaseBoxRef} className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] mb-2">
                  {product.categoryLabel}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#292522] leading-[1.04]">
                  {product.name}
                </h1>
                <p className="text-xs text-[#77766D] mt-2">{product.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-medium text-[#292522]">
                  {formatINR(activeVariant.price)}
                </span>
                {activeVariant.originalPrice && (
                  <span className="text-base text-[#77766D] line-through">
                    {formatINR(activeVariant.originalPrice)}
                  </span>
                )}
                {discount && (
                  <span className="px-2.5 py-0.5 bg-[#343D2F] text-[#FAF9F5] text-[10px] uppercase tracking-[0.18em]">
                    Save {discount}%
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#292522]/85 leading-relaxed">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#77766D]">
                  Size / Format
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const active = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-4 py-2.5 text-xs border transition-colors ${
                          active
                            ? 'bg-[#343D2F] text-[#FAF9F5] border-[#343D2F]'
                            : 'bg-[#FAF9F5] text-[#292522] border-[#D5B99A]/60 hover:border-[#292522]'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-stretch gap-3">
                  <div className="inline-flex items-center border border-[#D5B99A]/70 bg-[#FAF9F5]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3.5 py-3 text-[#292522] hover:bg-[#E8E4D8]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-sm font-medium">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-3.5 py-3 text-[#292522] hover:bg-[#E8E4D8]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product, activeVariant.id, quantity, true)}
                    className="flex-1 py-4 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#242B22] transition-colors inline-flex items-center justify-center gap-2.5"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    className={`px-4 border transition-colors ${
                      wishlisted
                        ? 'border-[#A16D4C] bg-[#A16D4C]/10 text-[#A16D4C]'
                        : 'border-[#D5B99A]/70 bg-[#FAF9F5] text-[#292522]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#A16D4C]' : ''}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, activeVariant.id, quantity, false);
                    setBuyNowNotice(true);
                  }}
                  className="w-full py-3.5 border border-[#292522] text-[#292522] text-xs uppercase tracking-[0.22em] hover:bg-[#E8E4D8] transition-colors"
                >
                  Buy Now
                </button>

                {buyNowNotice && (
                  <div className="p-4 bg-[#FAF9F5] border border-[#343D2F]/35 text-xs text-[#292522] space-y-1.5">
                    <div className="flex items-center gap-2 font-medium text-[#343D2F]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Added to Bag · Checkout Gateway Ready</span>
                    </div>
                    <p className="text-[#77766D]">
                      This item is in your shopping bag. Live express checkout becomes active once a payment gateway is configured.{' '}
                      <Link to="/cart" className="text-[#292522] underline underline-offset-4">
                        Review Bag
                      </Link>
                    </p>
                  </div>
                )}
              </div>

              {/* Delivery Note */}
              <div className="flex items-center gap-3 p-4 bg-[#FAF9F5] border border-[#D5B99A]/40 text-xs text-[#77766D]">
                <Truck className="w-4 h-4 text-[#343D2F] shrink-0" />
                <span>Complimentary shipping across India on orders above ₹2,500.</span>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="border-t border-[#292522]/15 divide-y divide-[#292522]/15">
              {accordionItems.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <span className="font-serif text-xl text-[#292522]">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#77766D] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pt-3 pb-1">{item.content}</div>}
                  </div>
                );
              })}
            </div>

            {/* Product Reviews Empty State (Honest, Zero Fabricated Reviews) */}
            <div className="p-6 bg-[#FAF9F5] border border-[#D5B99A]/40 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A16D4C]">
                Community Reviews
              </p>
              <h2 className="font-serif text-2xl text-[#292522]">
                Awaiting First Verified Impressions
              </h2>
              <p className="text-xs text-[#77766D] leading-relaxed">
                No verified buyer reviews have been published for this sample SKU yet. Only authentic customer feedback from fulfilled orders is displayed here.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-16 border-t border-[#292522]/15">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
                Complete the Ritual
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#292522]">
                Thoughtful Pairings
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Purchase Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md border-t border-[#D5B99A]/60 px-4 sm:px-8 py-3.5 shadow-[0_-8px_30px_rgba(36,43,34,0.1)]">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-11 h-12 object-cover bg-[#E8E4D8] hidden sm:block shrink-0"
              />
              <div className="min-w-0">
                <p className="font-serif text-lg sm:text-xl text-[#292522] truncate">
                  {product.name}
                </p>
                <p className="text-xs text-[#77766D]">
                  {activeVariant.label} · {formatINR(activeVariant.price)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product, activeVariant.id, 1, true)}
              className="px-6 py-3 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors shrink-0"
            >
              Add to Bag
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
