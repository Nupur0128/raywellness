import { useState } from 'react';
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../lib/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Cart() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    freeShippingThreshold,
  } = useCart();

  const [gatewayNotice, setGatewayNotice] = useState(false);

  useDocumentTitle('Shopping Bag — RAY WELLNESS', 'Review your selected Ray Wellness rituals.');

  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 150;
  const total = subtotal + shippingFee;

  return (
    <main className="bg-[#F1EEE4] pt-36 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#292522]/15 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block mb-2">
              Bag Overview
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
              Your Shopping Bag
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.18em] text-[#77766D] hover:text-[#292522] underline underline-offset-4"
            >
              Empty Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-[#FAF9F5] p-14 border border-[#D5B99A]/45 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#E8E4D8] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-5 h-5 text-[#343D2F]" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl text-[#292522] mb-2">
              Your bag is empty
            </h2>
            <p className="text-sm text-[#77766D] mb-7">
              Discover thoughtful botanical formulations for skin, hair, body, and evening rest.
            </p>
            <Link
              to="/collection/skin-care"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors"
            >
              <span>Browse Skin Care</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Items Table */}
            <div className="lg:col-span-8 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="bg-[#FAF9F5] p-5 sm:p-6 border border-[#D5B99A]/40 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-24 h-28 bg-[#E8E4D8] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#A16D4C] mb-1">
                      {item.categoryLabel}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-2xl text-[#292522] hover:text-[#A16D4C] transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#77766D] mt-1">{item.variantLabel}</p>
                    <p className="text-sm text-[#292522] mt-2">
                      {formatINR(item.price)} each
                    </p>
                  </div>

                  <div className="flex items-center gap-5 self-end sm:self-center">
                    <div className="inline-flex items-center border border-[#D5B99A]/70 bg-[#F1EEE4]/70">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="px-3 py-2 text-[#292522] hover:bg-[#E8E4D8]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3.5 text-sm font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="px-3 py-2 text-[#292522] hover:bg-[#E8E4D8]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-medium text-base text-[#292522] min-w-[80px] text-right">
                      {formatINR(item.price * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#77766D] hover:text-[#A16D4C] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-[#FAF9F5] p-7 sm:p-8 border border-[#D5B99A]/50 space-y-6">
              <h2 className="font-serif text-3xl text-[#292522]">Order Summary</h2>

              <div className="space-y-3 text-sm border-y border-[#E8E4D8] py-5">
                <div className="flex justify-between">
                  <span className="text-[#77766D]">Subtotal</span>
                  <span className="text-[#292522]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#77766D]">Estimated Shipping</span>
                  <span className="text-[#292522]">
                    {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#77766D]">
                  Estimated Total
                </span>
                <span className="font-serif text-3xl text-[#292522]">
                  {formatINR(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setGatewayNotice(true)}
                className="w-full py-4 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#242B22] transition-colors"
              >
                Proceed to Checkout
              </button>

              {gatewayNotice && (
                <div className="p-4 bg-[#F1EEE4] border border-[#343D2F]/35 text-xs text-[#292522] space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-[#343D2F]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Payment Gateway Configuration Pending</span>
                  </div>
                  <p className="text-[#77766D] leading-relaxed">
                    No charge was processed. This storefront is structured to connect seamlessly with Razorpay, Stripe, or Cashfree checkout APIs when configured.
                  </p>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
