import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'validated'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);

    if (!isValid) {
      setStatus('error');
      setFeedback('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setStatus('validated');
    setFeedback(
      `Thank you — ${cleaned} passed validation. Newsletter delivery will become active once the mailing backend is connected.`
    );
  };

  return (
    <section className="py-24 lg:py-28 bg-[#343D2F] text-[#FAF9F5] relative overflow-hidden">
      {/* Delicate Geometric Botanical Border Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-[#FAF9F5]/10"
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
        <Reveal>
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D5B99A] block mb-4">
            The Botanical Dispatch
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.06] mb-5">
            Good Things, Delivered
            <br />
            <span className="italic text-[#D5B99A]">to Your Inbox.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF9F5]/75 max-w-lg mx-auto leading-relaxed mb-10 font-light">
            Receive quiet notes on seasonal formulations, botanical journal essays, and early access to limited gift editions.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto" noValidate>
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email Address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                className="flex-1 bg-[#242B22]/70 border border-[#FAF9F5]/25 px-5 py-4 text-sm text-[#FAF9F5] placeholder:text-[#FAF9F5]/45 focus:outline-none focus:border-[#D5B99A] transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#FAF9F5] text-[#242B22] text-xs uppercase tracking-[0.22em] hover:bg-[#D5B99A] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {status !== 'idle' && (
              <div
                role="status"
                className={`mt-4 p-3.5 text-xs flex items-start justify-center gap-2 text-left sm:text-center border ${
                  status === 'error'
                    ? 'bg-[#A16D4C]/20 border-[#A16D4C]/60 text-[#FAF9F5]'
                    : 'bg-[#242B22]/80 border-[#D5B99A]/40 text-[#FAF9F5]/90'
                }`}
              >
                {status === 'error' ? (
                  <AlertCircle className="w-4 h-4 text-[#D5B99A] shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#D5B99A] shrink-0 mt-0.5" />
                )}
                <span>{feedback}</span>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
