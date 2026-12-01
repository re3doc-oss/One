import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Server,
  X,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  FOOTER_COLUMNS,
  FooterLinkItem,
} from '../data/homepageData';
import { PageId } from '../types/navigation';
import { BrandLogo } from './Header';

interface FooterProps {
  onScrollToSection: (id: string) => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const REGIONS = [
  { code: 'US', label: 'United States', currency: 'USD $' },
  { code: 'UK', label: 'United Kingdom', currency: 'GBP £' },
  { code: 'EU', label: 'European Union', currency: 'EUR €' },
  { code: 'CA', label: 'Canada', currency: 'CAD $' },
  { code: 'AU', label: 'Australia', currency: 'AUD $' },
  { code: 'PK', label: 'Pakistan', currency: 'PKR ₨' },
  { code: 'GL', label: 'Global (International)', currency: 'USD $' },
];

type PolicyKey = 'privacy' | 'terms' | 'cookies' | 'gdpr' | 'sla' | 'aup' | 'refund';

const POLICY_DETAILS: Record<
  PolicyKey,
  { title: string; updated: string; paragraphs: string[] }
> = {
  terms: {
    title: 'Terms of Service — HostXeon Ltd (hostxeon.com)',
    updated: 'Effective January 2026',
    paragraphs: [
      'All hosting accounts, cloud virtual private servers, and domain services provisioned by HostXeon Ltd are governed by our standard Master Services Agreement. Each subscription includes our 99.9% Network & Hardware Uptime SLA, automated SSL provisioning, and redundant multi-datacenter connectivity.',
      'Domain registrations and renewals follow ICANN rules and ccTLD registry guidelines. Customers agree to use services lawfully in compliance with our Acceptable Use Policy. Malicious activity, unauthorized port scanning, or phishing will result in immediate service suspension.',
      'Subscriptions renew automatically at transparent posted renewal rates unless cancelled before the renewal date through the client control panel.',
    ],
  },
  privacy: {
    title: 'Privacy Policy — HostXeon Ltd',
    updated: 'Effective January 2026',
    paragraphs: [
      'HostXeon Ltd values your privacy. We collect only the essential account, billing, contact, and DNS configuration data required to provision, manage, and safeguard your hosting servers and domain names.',
      'We never sell, rent, or trade personal data to third-party advertisers or data brokers. All customer information is encrypted in transit and at rest in ISO 27001-certified data facilities.',
      'Free Lifetime WHOIS Privacy Guard is included on all eligible domain extensions to shield your personal phone, street address, and email from public web registries.',
    ],
  },
  cookies: {
    title: 'Cookie Policy & Preferences',
    updated: 'Effective January 2026',
    paragraphs: [
      'HostXeon uses essential session cookies to remember shopping cart items, selected currency/region, and authentication sessions. These cookies are strictly necessary for website functionality.',
      'Anonymized performance cookies help us identify slow server response times and improve platform usability. You can adjust your cookie settings at any time through your browser.',
    ],
  },
  gdpr: {
    title: 'UK & EU GDPR Compliance and Data Processing',
    updated: 'Effective January 2026',
    paragraphs: [
      'HostXeon Ltd operates in full accordance with the UK General Data Protection Regulation (UK GDPR) and EU GDPR. Customers have the right to access, rectify, export, or permanently delete their personal data upon request.',
      'Data Processing Agreements (DPA) incorporating standard contractual clauses (SCCs) are available for business clients hosting European customer data.',
    ],
  },
  sla: {
    title: '99.9% Uptime Service Level Agreement (SLA)',
    updated: 'Effective January 2026',
    paragraphs: [
      'HostXeon guarantees 99.9% network and hardware availability for all NVMe Web Hosting, Managed WordPress, and Cloud VPS infrastructure across North America and Europe.',
      'In the rare event of unscheduled downtime exceeding 0.1% in any billing month, affected customers are eligible for pro-rated account hosting credits in accordance with our SLA guidelines.',
    ],
  },
  refund: {
    title: '30-Day Money-Back Guarantee & Refund Policy',
    updated: 'Effective January 2026',
    paragraphs: [
      'Every new Web Hosting, WordPress Hosting, and Cloud VPS subscription comes with an unconditional 30-day money-back guarantee. If you are not completely satisfied, contact our support team within 30 days for a full refund.',
      'Domain registration and transfer fees are non-refundable once registered with ICANN or national registry authorities, but the domain ownership remains yours for the full paid term.',
    ],
  },
  aup: {
    title: 'Acceptable Use Policy (AUP)',
    updated: 'Effective January 2026',
    paragraphs: [
      'HostXeon prohibits the hosting or transmission of unsolicited bulk email (spam), malware, phishing pages, copyrighted material without authorization, and any denial-of-service attack vectors.',
      'Shared hosting resources must not be used as bulk archival storage or peer-to-peer file sharing mirrors, ensuring optimal performance for all neighboring tenants.',
    ],
  },
};

const PAYMENT_METHODS = [
  'VISA',
  'Mastercard',
  'AMEX',
  'PayPal',
  'Apple Pay',
  'Google Pay',
  'Discover',
  'Bitcoin / USDT',
];

const TRUST_CERTIFICATIONS = [
  'ICANN Accredited Registrar',
  'cPanel Certified Partner',
  'CloudLinux OS Protected',
  'LiteSpeed Web Server',
  '99.9% Uptime SLA',
  '30-Day Money-Back Guarantee',
  'ISO 27001 Certified Facilities',
  'UK & EU GDPR Compliant',
];

export const Footer: React.FC<FooterProps> = ({
  onScrollToSection,
  onNavigate,
}) => {
  const [regionOpen, setRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleFooterLinkClick = (link: FooterLinkItem) => {
    if (link.policyId) {
      setActivePolicy(link.policyId);
      return;
    }
    if (link.pageTarget) {
      onNavigate(link.pageTarget, link.target);
      return;
    }
    if (link.target) {
      onScrollToSection(link.target);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
    window.setTimeout(() => setNewsletterDone(false), 5000);
  };

  return (
    <footer className="w-full text-white bg-[#031E16]">
      {/* 1. HostXeon Newsletter & Stay Ahead of the Curve Strip */}
      <div className="w-full bg-[#022B1F] border-b border-emerald-900/60 py-6 sm:py-7">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-[#FFC700] text-[12px] font-extrabold tracking-wider uppercase mb-1">
                <Server className="w-4 h-4" />
                <span>Stay Ahead Of The Curve</span>
              </div>
              <h3 className="font-display font-bold text-[18px] sm:text-[20px] text-white">
                Subscribe for Hosting Tips, Security Patches &amp; Exclusive Deals
              </h3>
              <p className="text-[13px] text-emerald-100/75 mt-0.5 max-w-xl">
                Get monthly server optimization guides, WordPress speed tweaks, and seasonal promo codes. No spam ever.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto"
            >
              <div className="relative flex-1 sm:w-72 min-w-0">
                <Mail className="w-4 h-4 text-emerald-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full min-h-[42px] pl-10 pr-3 py-2 rounded-xl bg-white/10 border border-white/20 text-[13px] text-white placeholder:text-emerald-100/50 focus:outline-none focus:border-[#FFC700]"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13px] px-5 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {newsletterDone && (
            <div className="mt-3 flex items-center gap-2 text-[12.5px] font-bold text-[#4ADE80]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Thank you! You are now subscribed to HostXeon announcements.</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Multi-Column HostXeon Directory */}
      <div className="w-full pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12">
            {/* Left Brand Profile, Offices & Contact (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label={BRAND_CONFIG.name}
                className="inline-block cursor-pointer"
              >
                <BrandLogo variant="light" />
              </button>

              <p className="text-[13px] text-white/75 leading-[1.65] max-w-sm">
                Empowering millions of websites with fast, reliable, and secure cloud hosting solutions since 2015.
                Engineered for ultra-fast NVMe storage, Managed WordPress, root Cloud VPS, and global domains.
              </p>

              {/* Direct Engineering Support Channels */}
              <div className="space-y-2 pt-1 text-[12.5px] text-white/80">
                <a
                  href={`mailto:${BRAND_CONFIG.supportEmail}`}
                  className="flex items-center gap-2 hover:text-[#FFC700] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FFC700] shrink-0" />
                  <span>{BRAND_CONFIG.supportEmail} (24/7 Desk)</span>
                </a>
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-2 hover:text-[#FFC700] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FFC700] shrink-0" />
                  <span>{BRAND_CONFIG.phone} (Global Toll-Free)</span>
                </a>
                <div className="flex items-start gap-2 text-white/70">
                  <MapPin className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    <strong>UK Office:</strong> 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, UK
                  </span>
                </div>
                <div className="flex items-start gap-2 text-white/70 pl-6">
                  <span className="leading-snug">
                    <strong>US Operations:</strong> 123 Cloud Street, Suite 400, San Francisco, CA 94102, USA
                  </span>
                </div>
              </div>

              {/* Currency & Region Selector */}
              <div className="pt-2 relative inline-block">
                <button
                  type="button"
                  onClick={() => setRegionOpen(!regionOpen)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-white/20 bg-[#06291E] hover:bg-[#093628] text-[12px] text-white transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#FFC700] shrink-0" />
                  <span className="whitespace-nowrap font-medium">
                    {selectedRegion.label} ({selectedRegion.currency})
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
                </button>

                {regionOpen && (
                  <div className="absolute left-0 bottom-full mb-2 w-64 bg-[#072B20] border border-white/20 rounded-xl shadow-xl p-1.5 z-40">
                    <div className="px-2.5 py-1 text-[11px] font-bold text-white/50 uppercase tracking-wider">
                      Select Region &amp; Currency
                    </div>
                    {REGIONS.map((region) => (
                      <button
                        key={region.code}
                        type="button"
                        onClick={() => {
                          setSelectedRegion(region);
                          setRegionOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 rounded-lg text-[12px] hover:bg-white/10 flex items-center justify-between cursor-pointer text-white"
                      >
                        <span>{region.label}</span>
                        <span className="text-[#FFC700] font-bold text-[11px] tabular-nums">
                          {region.currency}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Structured Navigation Columns (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5 lg:gap-7">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="space-y-2.5 min-w-0">
                  <h4 className="text-[13.5px] font-bold text-white tracking-tight">
                    {col.title}
                  </h4>
                  <ul className="space-y-1.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => handleFooterLinkClick(link)}
                          className="py-0.5 text-[12.5px] text-white/75 hover:text-[#FFC700] transition-colors text-left leading-snug cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Trust, Certifications & Industry Guarantees Strip */}
          <div className="pt-6 pb-6 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {TRUST_CERTIFICATIONS.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] sm:text-[11.5px] font-semibold text-emerald-100/90 whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 4. Payment Methods Accepted Strip */}
          <div className="pt-5 pb-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2">
              <span className="text-[11.5px] text-white/60 mr-1">
                Accepted Payments:
              </span>
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="px-2 py-0.5 rounded bg-white/8 border border-white/12 text-[11px] font-semibold text-white/85 tracking-wide"
                >
                  {method}
                </span>
              ))}
            </div>

            <div className="inline-flex items-center justify-center gap-2 text-[12px] text-white/80">
              <Lock className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
              <span>PCI-DSS Level 1 Encrypted Checkout · 256-bit TLS 1.3</span>
            </div>
          </div>

          {/* 5. Bottom Copyright, Social & Legal Links Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="text-[12px] text-white/65">
              © {BRAND_CONFIG.year} {BRAND_CONFIG.legalEntity} ({BRAND_CONFIG.domain}). All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] text-white/75">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('sla')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                Uptime SLA
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('refund')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                Refund Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('cookies')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                Cookies
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('gdpr')}
                className="py-0.5 hover:text-[#FFC700] transition-colors cursor-pointer"
              >
                GDPR
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {[
                { label: 'LinkedIn', short: 'in' },
                { label: 'X (Twitter)', short: '𝕏' },
                { label: 'YouTube', short: '▶' },
                { label: 'Facebook', short: 'f' },
              ].map((social) => (
                <button
                  key={social.label}
                  type="button"
                  onClick={() => onScrollToSection('top')}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[11px] font-bold text-white/80 hover:text-[#FFC700] hover:border-[#FFC700] transition-colors cursor-pointer"
                >
                  {social.short}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Compliance Policy Interactive Modal */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white text-[#141414] rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-3.5 mb-4">
              <div>
                <h4 className="font-display font-bold text-lg text-[#141414]">
                  {POLICY_DETAILS[activePolicy].title}
                </h4>
                <p className="text-[11.5px] text-neutral-500 mt-0.5">
                  {POLICY_DETAILS[activePolicy].updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close legal policy"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-[13px] text-neutral-700 leading-relaxed">
              {POLICY_DETAILS[activePolicy].paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
              <span>Support desk: {BRAND_CONFIG.supportEmail}</span>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="bg-[#023324] hover:bg-[#044733] text-white font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
