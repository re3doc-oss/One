import React, { useState } from 'react';
import {
  Check,
  Minus,
  ArrowRight,
  Server,
  ShieldCheck,
  Zap,
  HardDrive,
} from 'lucide-react';
import { PageId } from '../../types/navigation';

interface HostingPageProps {
  onAddToCart: (label: string, price: string, category?: 'hosting' | 'domain' | 'vps' | 'addon') => void;
  onOpenMigration: () => void;
  onNavigate: (page: PageId) => void;
}

const HOSTING_TIERS = [
  {
    id: 'starter',
    name: 'Starter Cloud',
    tagline: 'Reliable NVMe hosting for portfolios, personal sites, and new launches.',
    monthly: '$7.99',
    annual: '$2.49',
    biennial: '$1.99',
    renewal: 'Renews at $7.99/mo',
    highlights: [
      '1 Website Hosted',
      '50 GB NVMe SSD Storage',
      '100 GB Monthly Bandwidth',
      'Free SSL Certificate',
      'Weekly Automated Backups',
      '24/7 Live Chat Support',
    ],
  },
  {
    id: 'business',
    name: 'Business NVMe',
    tagline: 'High-concurrency cloud hosting for company sites, WordPress & stores.',
    monthly: '$11.99',
    annual: '$4.99',
    biennial: '$3.99',
    renewal: 'Renews at $11.99/mo',
    featured: true,
    badge: 'MOST POPULAR',
    highlights: [
      'Unlimited Websites',
      '150 GB NVMe SSD Storage',
      'Unmetered Bandwidth',
      'Xeon AI Website Builder Included',
      'Daily Cloud Backups + Staging',
      'Free .com Domain (1st Year)',
    ],
  },
  {
    id: 'cloud-pro',
    name: 'Cloud Pro',
    tagline: 'Isolated vCPU, dedicated RAM, and priority routing for scaling traffic.',
    monthly: '$19.99',
    annual: '$11.99',
    biennial: '$9.49',
    renewal: 'Renews at $19.99/mo',
    highlights: [
      'Unlimited Websites + Dedicated IP',
      '400 GB High-Speed NVMe RAID-10',
      'Dedicated 4 vCPU & 8 GB RAM',
      '99.9% Uptime SLA Guarantee',
      'Real-Time Malware Shield & WAF',
      'Priority Engineering Support',
    ],
  },
];

const COMPARISON_ROWS: {
  feature: string;
  starter: string | boolean;
  business: string | boolean;
  cloudPro: string | boolean;
}[] = [
  { feature: 'Websites Hosted', starter: '1 Site', business: 'Unlimited', cloudPro: 'Unlimited' },
  { feature: 'NVMe SSD Storage', starter: '50 GB', business: '150 GB', cloudPro: '400 GB' },
  { feature: 'Monthly Bandwidth', starter: '100 GB', business: 'Unmetered', cloudPro: 'Unmetered' },
  { feature: 'Business Email Inboxes', starter: '5 Accounts', business: '25 Accounts', cloudPro: 'Unlimited' },
  { feature: 'Free SSL Certificate', starter: true, business: true, cloudPro: true },
  { feature: 'Automated Backups', starter: 'Weekly', business: 'Daily', cloudPro: 'Daily + On-Demand' },
  { feature: 'Xeon AI Website Builder', starter: false, business: true, cloudPro: true },
  { feature: '1-Click Staging Environment', starter: false, business: true, cloudPro: true },
  { feature: 'Dedicated IPv4 Address', starter: false, business: false, cloudPro: true },
  { feature: '99.9% Uptime SLA Credit', starter: true, business: true, cloudPro: true },
];

export const HostingPage: React.FC<HostingPageProps> = ({
  onAddToCart,
  onOpenMigration,
  onNavigate,
}) => {
  const [term, setTerm] = useState<'annual' | 'biennial' | 'monthly'>('annual');

  const getPrice = (tier: (typeof HOSTING_TIERS)[number]) => {
    if (term === 'biennial') return tier.biennial;
    if (term === 'monthly') return tier.monthly;
    return tier.annual;
  };

  return (
    <div className="w-full bg-white">
      {/* Crisp Editorial Split Hero */}
      <section className="w-full bg-white border-b border-neutral-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>NVMe Web &amp; Cloud Hosting</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">99.9% Uptime SLA</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Est. 2015</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-5 text-balance">
              High-Speed Cloud Hosting Engineered For Reliability
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] max-w-2xl mb-7 sm:mb-8 leading-relaxed">
              Every HostXeon plan runs on enterprise PCIe Gen4 NVMe SSD arrays
              with free SSL certificates, automated backups, and 24/7 specialist
              engineering support.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenMigration}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#023324] hover:bg-[#044733] text-white font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Free Site Migration
                <ArrowRight className="w-4 h-4 text-[#FFC700]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('vps')}
                className="min-h-[46px] bg-[#F7F8F7] hover:bg-neutral-100 border border-neutral-300 text-[#141414] font-semibold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Need Root Access? View VPS
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#023324] text-white rounded-2xl p-6 sm:p-8 border border-[#023324] shadow-xl">
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/15">
                <span className="font-display font-bold text-[16px]">
                  HostXeon NVMe Cloud Cluster
                </span>
                <span className="text-[12px] font-bold text-[#FFC700] tabular-nums">
                  From $1.99/mo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 mb-5">
                <div className="bg-white/6 border border-white/12 rounded-xl p-4">
                  <div className="text-[11.5px] text-white/70 mb-1">
                    Avg. Server TTFB
                  </div>
                  <div className="font-display font-extrabold text-[24px] text-[#FFC700] tabular-nums">
                    42 ms
                  </div>
                </div>
                <div className="bg-white/6 border border-white/12 rounded-xl p-4">
                  <div className="text-[11.5px] text-white/70 mb-1">
                    Uptime Guarantee
                  </div>
                  <div className="font-display font-extrabold text-[24px] text-[#4ADE80] tabular-nums">
                    99.9%
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-[13px] text-white/85 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Storage Architecture</span>
                  <span className="font-semibold">PCIe Gen4 NVMe RAID-10</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Network &amp; Protocol</span>
                  <span className="font-semibold">HTTP/3 + TLS 1.3 + Brotli</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Site Migration</span>
                  <span className="font-semibold text-[#4ADE80]">Free Zero-Downtime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards + Billing Selector */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] tracking-[-0.02em]">
                Compare Cloud Hosting Plans
              </h2>
              <p className="text-[14.5px] sm:text-[15px] text-neutral-600 mt-1.5">
                Switch billing terms anytime. 30-day money-back guarantee included.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center p-1 bg-white border border-neutral-200 rounded-lg self-start max-w-full gap-1 sm:gap-0">
              <button
                type="button"
                onClick={() => setTerm('biennial')}
                className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-md text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  term === 'biennial'
                    ? 'bg-[#023324] text-white'
                    : 'text-neutral-600 hover:text-[#141414]'
                }`}
              >
                24 Months (-75%)
              </button>
              <button
                type="button"
                onClick={() => setTerm('annual')}
                className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-md text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  term === 'annual'
                    ? 'bg-[#023324] text-white'
                    : 'text-neutral-600 hover:text-[#141414]'
                }`}
              >
                12 Months (-69%)
              </button>
              <button
                type="button"
                onClick={() => setTerm('monthly')}
                className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-md text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  term === 'monthly'
                    ? 'bg-[#023324] text-white'
                    : 'text-neutral-600 hover:text-[#141414]'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5 items-stretch">
            {HOSTING_TIERS.map((tier) => {
              const price = getPrice(tier);
              const isFeatured = !!tier.featured;
              return (
                <div
                  key={tier.id}
                  className={`rounded-xl p-4 sm:p-5 lg:p-6 flex flex-col justify-between transition-all ${
                    isFeatured
                      ? 'bg-[#023324] text-white border border-emerald-400/35 ring-1 ring-emerald-500/25 shadow-xs'
                      : 'bg-white text-[#141414] border border-neutral-200/90 shadow-2xs hover:border-[#023324]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-display font-bold text-[18px] sm:text-[19px] lg:text-[20px]">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span className="bg-[#FFC700] text-[#141414] text-[9.5px] font-extrabold px-2 py-0.5 rounded uppercase whitespace-nowrap">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[12px] sm:text-[12.5px] leading-snug mb-4 min-h-[32px] ${
                        isFeatured ? 'text-white/80' : 'text-neutral-500'
                      }`}
                    >
                      {tier.tagline}
                    </p>
                    <div className="mb-4 pb-4 border-b border-current/10">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-extrabold text-[28px] sm:text-[30px] lg:text-[32px] leading-none tabular-nums">
                          {price}
                        </span>
                        <span
                          className={`text-[12.5px] ${
                            isFeatured ? 'text-white/75' : 'text-neutral-500'
                          }`}
                        >
                          / mo
                        </span>
                      </div>
                      <div
                        className={`text-[11px] mt-1 truncate ${
                          isFeatured ? 'text-white/65' : 'text-neutral-400'
                        }`}
                      >
                        {term === 'monthly'
                          ? 'Month-to-month flexible'
                          : `${tier.renewal} · Intro term`}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-5">
                      {tier.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-[12.5px] leading-snug">
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#FFC700]' : 'text-[#00A859]'
                            }`}
                            strokeWidth={2.5}
                          />
                          <span className={isFeatured ? 'text-white/90' : 'text-neutral-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(tier.name, `${price}/mo`, 'hosting')}
                    className={`w-full min-h-[40px] sm:min-h-[42px] py-2.5 px-3.5 rounded-lg text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isFeatured
                        ? 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                        : 'bg-[#023324] hover:bg-[#044733] text-white'
                    }`}
                  >
                    Select {tier.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Spec Comparison Matrix */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414]">
              Technical Specification Matrix
            </h2>
            <p className="text-[14.5px] text-neutral-500 mt-1">
              Full resource allocations across all HostXeon shared and cloud nodes.
            </p>
          </div>

          <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#F7F8F7] border-b border-neutral-200 text-[13px] font-bold text-[#141414]">
                  <th className="py-4 px-5">Feature / Allocation</th>
                  <th className="py-4 px-5">Starter Cloud</th>
                  <th className="py-4 px-5 text-[#023324]">Business NVMe</th>
                  <th className="py-4 px-5">Cloud Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-[13px]">
                {COMPARISON_ROWS.map((row) => {
                  const renderCell = (val: string | boolean) => {
                    if (val === true) {
                      return <Check className="w-4 h-4 text-[#00A859]" strokeWidth={2.5} />;
                    }
                    if (val === false) {
                      return <Minus className="w-4 h-4 text-neutral-300" />;
                    }
                    return <span className="font-medium text-[#141414] tabular-nums">{val}</span>;
                  };

                  return (
                    <tr key={row.feature} className="hover:bg-neutral-50/70">
                      <td className="py-3.5 px-5 font-medium text-neutral-700">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-5">{renderCell(row.starter)}</td>
                      <td className="py-3.5 px-5 bg-[#023324]/[0.02]">
                        {renderCell(row.business)}
                      </td>
                      <td className="py-3.5 px-5">{renderCell(row.cloudPro)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 4 Hardware Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 lg:gap-5 mt-10 sm:mt-12">
            {[
              {
                icon: HardDrive,
                title: 'NVMe RAID-10 Storage',
                desc: 'Enterprise PCIe Gen4 storage drives for up to 10x faster database reads.',
              },
              {
                icon: Zap,
                title: 'HTTP/3 & Edge Cache',
                desc: 'Low-latency TLS 1.3 and Brotli compression enabled on every domain.',
              },
              {
                icon: ShieldCheck,
                title: 'Proactive WAF & SSL',
                desc: 'Automatic Let’s Encrypt SSL plus continuous malware & brute-force blocking.',
              },
              {
                icon: Server,
                title: 'Zero-Downtime Migration',
                desc: 'Our engineers transfer your existing cPanel, files, and email free of charge.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F7F8F7] border border-neutral-200/80 rounded-xl p-4 lg:p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-[14.5px] lg:text-[15px] text-[#141414] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[12px] lg:text-[12.5px] text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
