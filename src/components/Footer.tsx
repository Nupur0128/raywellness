import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'preview-ready'>('idle');
  const [message, setMessage] = useState('');

  const handleFooterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('preview-ready');
    setMessage(
      'Email format validated. Live newsletter backend integration is awaiting connection.'
    );
  };

  return (
    <footer className="bg-[#242B22] text-[#FAF9F5] border-t border-[#343D2F]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FAF9F5]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.18em] uppercase font-light text-[#FAF9F5]">
                Ray Wellness
              </span>
            </Link>
            <p className="text-sm text-[#FAF9F5]/70 leading-relaxed max-w-sm">
              Botanical skincare, haircare, bodycare, and restorative wellness rituals inspired by nature. Thoughtfully formulated for unhurried everyday care.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D5B99A]">
              raywellness.in
            </p>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#D5B99A] font-sans">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF9F5]/80">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/collection/${category.slug}`}
                    className="hover:text-[#D5B99A] transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/offers" className="hover:text-[#D5B99A] transition-colors">
                  Gift Sets &amp; Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Journal */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#D5B99A] font-sans">
              World of Ray
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF9F5]/80">
              <li>
                <Link to="/our-story" className="hover:text-[#D5B99A] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-[#D5B99A] transition-colors">
                  The Ray Journal
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#D5B99A] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#D5B99A] transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#D5B99A] font-sans">
              Customer Care &amp; Updates
            </h3>
            <p className="text-sm text-[#FAF9F5]/75 leading-relaxed">
              Have a question about rituals, gifting, or order configuration? Visit our{' '}
              <Link
                to="/contact"
                className="text-[#D5B99A] underline underline-offset-4 hover:text-[#FAF9F5]"
              >
                Contact &amp; Care page
              </Link>{' '}
              (official support channels are configured prior to live store launch).
            </p>

            {/* Footer Mini Newsletter */}
            <form onSubmit={handleFooterSubscribe} className="pt-2 space-y-2" noValidate>
              <label htmlFor="footer-email" className="sr-only">
                Email address for updates
              </label>
              <div className="flex border-b border-[#FAF9F5]/30 focus-within:border-[#D5B99A] transition-colors">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-2.5 text-sm text-[#FAF9F5] placeholder:text-[#FAF9F5]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit email"
                  className="px-3 text-[#D5B99A] hover:text-[#FAF9F5] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status !== 'idle' && (
                <p
                  className={`text-xs flex items-center gap-1.5 ${
                    status === 'error' ? 'text-[#D5B99A]' : 'text-[#FAF9F5]/80'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#D5B99A]" />
                  )}
                  <span>{message}</span>
                </p>
              )}
            </form>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-5 text-xs uppercase tracking-[0.18em] text-[#FAF9F5]/70">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D5B99A] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D5B99A] transition-colors"
              >
                Pinterest
              </a>
              <Link to="/contact" className="hover:text-[#D5B99A] transition-colors">
                Concierge
              </Link>
            </div>
          </div>
        </div>

        {/* Policies & Payment Readiness Row */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-[#FAF9F5]/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} RAY WELLNESS</span>
            <Link to="/policies/shipping-and-returns" className="hover:text-[#FAF9F5] transition-colors">
              Shipping &amp; Returns
            </Link>
            <Link to="/policies/privacy-policy" className="hover:text-[#FAF9F5] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/policies/terms-and-conditions" className="hover:text-[#FAF9F5] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
            <span className="text-[#FAF9F5]/45">Payment Gateway Ready:</span>
            <span className="px-2.5 py-1 border border-[#FAF9F5]/15 text-[#FAF9F5]/75">
              UPI
            </span>
            <span className="px-2.5 py-1 border border-[#FAF9F5]/15 text-[#FAF9F5]/75">
              Cards
            </span>
            <span className="px-2.5 py-1 border border-[#FAF9F5]/15 text-[#FAF9F5]/75">
              NetBanking
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
