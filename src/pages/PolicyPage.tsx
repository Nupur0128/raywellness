import { useParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const POLICY_COPY: Record<string, { title: string; subtitle: string; paragraphs: string[] }> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'Client-side preview notice',
    paragraphs: [
      'Ray Wellness respects your privacy. In this storefront build, your shopping bag and wishlist selections remain strictly in your local browser storage and are not transmitted to external servers.',
      'Before launching live commerce on raywellness.in, update this policy with your finalized data-retention, cookie, and payment processor disclosures.',
    ],
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    subtitle: 'Storefront usage & sample catalogue terms',
    paragraphs: [
      'Product formulations, sample SKUs, and pricing shown in this build are configurable storefront placeholders prepared for Ray Wellness.',
      'Final product specifications, INCI disclosures, and regional tax terms should be verified prior to activating live payment collection.',
    ],
  },
  'shipping-and-returns': {
    title: 'Shipping & Returns',
    subtitle: 'Dispatch & care guidelines',
    paragraphs: [
      'Eligible orders above ₹2,500 qualify for complimentary standard shipping across India within this sample storefront configuration.',
      'Final courier SLAs, return eligibility windows, and damaged-in-transit replacement protocols should be finalized before live dispatch.',
    ],
  },
};

export function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const policy = POLICY_COPY[slug ?? ''] ?? POLICY_COPY['privacy-policy'];

  useDocumentTitle(`${policy.title} — RAY WELLNESS`);

  return (
    <main className="bg-[#F1EEE4] pt-36 pb-24 min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#A16D4C] block">
          {policy.subtitle}
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
          {policy.title}
        </h1>
        <div className="space-y-4 pt-4 border-t border-[#292522]/15">
          {policy.paragraphs.map((text, idx) => (
            <p key={idx} className="text-base text-[#77766D] leading-relaxed">
              {text}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}
