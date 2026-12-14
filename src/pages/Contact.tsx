import { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Reveal } from '../components/Reveal';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function Contact() {
  useDocumentTitle(
    'Contact & Concierge — RAY WELLNESS',
    'Connect with RAY WELLNESS for ritual guidance, gifting inquiries, and customer care.'
  );

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: 'Product & Ritual Guidance',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<ContactFormState> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="bg-[#F1EEE4] pt-36 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Concierge &amp; Inquiries
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#292522] leading-[1.02]">
              We&apos;d Love to{' '}
              <span className="italic text-[#343D2F]">Hear From You.</span>
            </h1>
            <p className="text-base text-[#77766D] leading-relaxed mt-5">
              Reach out for personalized ritual suggestions, seasonal gifting inquiries, or wholesale collaborations.
            </p>
          </Reveal>

          <div className="p-7 bg-[#FAF9F5] border border-[#D5B99A]/45 space-y-4">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#343D2F]">
              <Mail className="w-4 h-4 text-[#A16D4C]" />
              <span>Support Channels</span>
            </div>
            <p className="text-sm text-[#77766D] leading-relaxed">
              Official telephone, studio address, and live support inbox details for <strong className="font-medium text-[#292522]">raywellness.in</strong> can be populated here once store operations go live.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#FAF9F5] p-8 sm:p-10 border border-[#D5B99A]/45 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#77766D] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#F1EEE4]/60 border border-[#D5B99A]/60 text-sm text-[#292522] focus:outline-none focus:border-[#343D2F]"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#A16D4C] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#77766D] mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 bg-[#F1EEE4]/60 border border-[#D5B99A]/60 text-sm text-[#292522] focus:outline-none focus:border-[#343D2F]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#A16D4C] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#77766D] mb-2"
              >
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-4 py-3 bg-[#F1EEE4]/60 border border-[#D5B99A]/60 text-sm text-[#292522] focus:outline-none focus:border-[#343D2F]"
              >
                <option>Product &amp; Ritual Guidance</option>
                <option>Curated Gifting &amp; Events</option>
                <option>Orders &amp; Shipping</option>
                <option>Press &amp; Collaborations</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] uppercase tracking-[0.18em] text-[#77766D] mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can assist your daily ritual..."
                className="w-full px-4 py-3 bg-[#F1EEE4]/60 border border-[#D5B99A]/60 text-sm text-[#292522] focus:outline-none focus:border-[#343D2F]"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#A16D4C] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-8 py-4 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] hover:bg-[#242B22] transition-colors"
            >
              Validate &amp; Preview Inquiry
            </button>

            {submitted && (
              <div
                role="status"
                className="p-4 bg-[#F1EEE4] border border-[#343D2F]/35 text-xs text-[#292522] flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#343D2F] shrink-0 mt-0.5" />
                <span>
                  Your inquiry passed client-side validation. Connect a form handler or email endpoint to dispatch messages to your Ray Wellness support inbox.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
