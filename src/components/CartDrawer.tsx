import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../lib/format';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    freeShippingThreshold,
  } = useCart();

  const prefersReduced = useReducedMotion();
  const [gatewayNoticeOpen, setGatewayNoticeOpen] = useState(false);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDrawer}
          className="fixed inset-0 z-50 bg-[#242B22]/45 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
            className="w-full max-w-md bg-[#FAF9F5] text-[#292522] h-full flex flex-col shadow-2xl border-l border-[#D5B99A]/40"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E8E4D8] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#343D2F]" strokeWidth={1.6} />
                <h2 className="font-serif text-2xl font-normal">Your Ritual Bag</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="p-2 -mr-2 text-[#77766D] hover:text-[#292522] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Complimentary Shipping Meter */}
            <div className="px-6 py-3.5 bg-[#F1EEE4] border-b border-[#E8E4D8]">
              <p className="text-xs text-[#292522] mb-2">
                {remainingForFreeShipping === 0
                  ? 'You have unlocked complimentary shipping across India.'
                  : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
              </p>
              <div className="w-full h-1 bg-[#E8E4D8] overflow-hidden">
                <div
                  className="h-full bg-[#343D2F] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#E8E4D8] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#77766D]" strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-2xl text-[#292522] mb-2">
                    Your bag is currently empty
                  </p>
                  <p className="text-sm text-[#77766D] max-w-xs mb-6">
                    Explore our botanical skincare, haircare, bodycare, and wellness essentials.
                  </p>
                  <Link
                    to="/collection/skin-care"
                    onClick={closeDrawer}
                    className="px-6 py-3 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex gap-4 pb-6 border-b border-[#E8E4D8] last:border-b-0"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeDrawer}
                      className="w-20 h-24 bg-[#E8E4D8] shrink-0 overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={closeDrawer}
                            className="font-serif text-lg leading-tight text-[#292522] hover:text-[#A16D4C] transition-colors"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.variantId)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#77766D] hover:text-[#A16D4C] p-1 -mr-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-[#77766D] mt-0.5">{item.variantLabel}</p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#D5B99A]/60 bg-[#F1EEE4]/60">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1.5 text-[#292522] hover:bg-[#E8E4D8] transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="px-2.5 py-1.5 text-[#292522] hover:bg-[#E8E4D8] transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-sm font-medium text-[#292522]">
                          {formatINR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 bg-[#F1EEE4] border-t border-[#D5B99A]/40 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#77766D]">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl text-[#292522]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#77766D]">
                  Taxes and final shipping rates calculated at checkout configuration.
                </p>

                {gatewayNoticeOpen && (
                  <div className="p-3.5 bg-[#FAF9F5] border border-[#343D2F]/30 text-xs text-[#292522] space-y-1.5">
                    <div className="flex items-center gap-2 font-medium text-[#343D2F]">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Payment Gateway Ready for Configuration</span>
                    </div>
                    <p className="text-[#77766D] leading-relaxed">
                      No payment has been charged. Connect your preferred gateway (such as Razorpay or Stripe) to enable live order processing.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="py-3.5 border border-[#292522]/30 text-center text-xs uppercase tracking-[0.18em] text-[#292522] hover:bg-[#E8E4D8] transition-colors"
                  >
                    View Bag
                  </Link>
                  <button
                    type="button"
                    onClick={() => setGatewayNoticeOpen(true)}
                    className="py-3.5 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.18em] hover:bg-[#242B22] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
