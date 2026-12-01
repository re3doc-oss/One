import React, { useState } from 'react';
import {
  Check,
  Minus,
  ArrowRight,
  Globe,
  HardDrive,
  Mail,
  Cpu,
} from 'lucide-react';

interface PricingShowcaseSectionProps {
  onSelectPlan: (planName: string, price: string) => void;
}

interface FeatureCategoryGroup {
  groupTitle: string;
  items: { label: string; included: boolean }[];
}

interface PlanTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  savePercent: string;
  renewalNote: string;
  featured?: boolean;
  badge?: string;
  specs: {
    websites: string;
    storage: string;
    compute: string;
    email: string;
  };
  featureGroups: FeatureCategoryGroup[];
}

const HOSTING_PLANS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Ideal for personal websites, portfolios, and first online launches.',
    monthlyPrice: '$7.99',
    annualPrice: '$2.49',
    savePercent: 'Save 69%',
    renewalNote: '12-month intro term · Renews at $7.99/mo',
    specs: {
      websites: '1 Website Hosted',
      storage: '50 GB NVMe SSD',
      compute: '1 GB RAM · 1 vCPU',
      email: '50 Email Accounts',
    },
    featureGroups: [
      {
        groupTitle: 'Domain & Hosting',
        items: [
          { label: '100 GB Monthly Bandwidth', included: true },
          { label: 'Free 1st-Year Domain (.com/.io)', included: false },
          { label: '99.9% Uptime SLA Guarantee', included: true },
        ],
      },
      {
        groupTitle: 'Builder & WordPress',
        items: [
          { label: 'Xeon AI Website Builder (Starter)', included: true },
          { label: '1-Click WordPress Installer', included: true },
          { label: '1-Click Staging Environment', included: false },
        ],
      },
      {
        groupTitle: 'Security, Backups & SEO',
        items: [
          { label: 'Free Wildcard SSL Certificate', included: true },
          { label: 'Weekly Automated Backups', included: true },
          { label: '24/7 Expert Chat Support', included: true },
        ],
      },
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Everything growing brands need: free domain, AI tools, daily backups & SEO.',
    monthlyPrice: '$11.99',
    annualPrice: '$4.99',
    savePercent: 'Save 58%',
    renewalNote: '12-month intro term · Renews at $11.99/mo',
    featured: true,
    badge: 'MOST POPULAR',
    specs: {
      websites: 'Unlimited Websites',
      storage: '150 GB NVMe SSD',
      compute: '4 GB RAM · 2 vCPU',
      email: '200 Email Accounts',
    },
    featureGroups: [
      {
        groupTitle: 'Domain & Hosting',
        items: [
          { label: 'Free Domain for 1st Year (.com/.co)', included: true },
          { label: 'Unmetered Bandwidth + Free Migration', included: true },
          { label: 'Business Email (@yourdomain.com)', included: true },
        ],
      },
      {
        groupTitle: 'Builder & WordPress',
        items: [
          { label: 'Full Xeon AI Builder + Booking Widgets', included: true },
          { label: 'Managed WordPress + Redis Cache', included: true },
          { label: '1-Click Staging & Cloning', included: true },
        ],
      },
      {
        groupTitle: 'Security, Backups & SEO',
        items: [
          { label: 'Daily Automated Backups & Restore', included: true },
          { label: 'SiteLock Malware Scan & SEO Toolkit', included: true },
          { label: 'Priority 24/7 Engineering Support', included: true },
        ],
      },
    ],
  },
  {
    id: 'cloud-pro',
    name: 'Cloud Pro & VPS',
    tagline: 'Dedicated ECC resources, full root SSH, and enterprise e-commerce speed.',
    monthlyPrice: '$19.99',
    annualPrice: '$11.99',
    savePercent: 'Save 40%',
    renewalNote: '12-month intro term · Renews at $19.99/mo',
    specs: {
      websites: 'Unlimited + Isolated KVM',
      storage: '400 GB High-Speed NVMe',
      compute: 'Dedicated vCPU · ECC RAM',
      email: 'Unlimited Email Accounts',
    },
    featureGroups: [
      {
        groupTitle: 'Domain & Infrastructure',
        items: [
          { label: 'Free Domain for 1st Year + WHOIS Privacy', included: true },
          { label: 'Dedicated IPv4 + 10 Gbps Uplink', included: true },
          { label: 'Full Root SSH & Custom OS Stack', included: true },
        ],
      },
      {
        groupTitle: 'Builder & WordPress',
        items: [
          { label: 'Full Xeon AI Studio + Custom Domains', included: true },
          { label: 'Dedicated PHP Workers & Staging', included: true },
          { label: 'WooCommerce & High-Traffic Tuning', included: true },
        ],
      },
      {
        groupTitle: 'Security, Backups & SLA',
        items: [
          { label: 'Daily Off-Site Snapshots + WAF Shield', included: true },
          { label: 'SEO Rank Monitor & Schema Automation', included: true },
          { label: '99.9% Uptime SLA & 30-Day Guarantee', included: true },
        ],
      },
    ],
  },
];

export const PricingShowcaseSection: React.FC<PricingShowcaseSectionProps> = ({
  onSelectPlan,
}) => {
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual');
  const [showFullComparison, setShowFullComparison] = useState(false);
  const [selectedMobileTab, setSelectedMobileTab] = useState<'starter' | 'business' | 'cloud-pro'>('business');

  return (
    <section id="pricing" className="w-full bg-[#F7F8F7] py-10 sm:py-14 lg:py-16 border-b border-neutral-200/80">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading + Billing Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold text-[#023324] mb-1">
              Transparent Hosting Plans
            </p>
            <h2 className="font-display font-bold text-[22px] sm:text-[28px] md:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.025em] text-[#141414] text-balance">
              Pick The Speed And Power Your Project Needs
            </h2>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 bg-white border border-neutral-200 rounded-xl self-start w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`flex-1 sm:flex-initial min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billing === 'annual'
                  ? 'bg-[#023324] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-[#141414]'
              }`}
            >
              Annual (Save up to 69%)
            </button>
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`flex-1 sm:flex-initial min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                billing === 'monthly'
                  ? 'bg-[#023324] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-[#141414]'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Mobile Quick Tier Switcher (< md) */}
        <div className="flex md:hidden items-center bg-white border border-neutral-200 rounded-xl p-1 mb-4">
          {HOSTING_PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => setSelectedMobileTab(plan.id as 'starter' | 'business' | 'cloud-pro')}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[12px] font-bold transition-all text-center truncate ${
                selectedMobileTab === plan.id
                  ? 'bg-[#023324] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-[#141414]'
              }`}
            >
              {plan.name} {plan.featured ? '★' : ''}
            </button>
          ))}
        </div>

        {/* 3 Pricing Plan Cards - Unified 3-column tablet & desktop grid (all 3 in 1 row on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5 items-stretch">
          {HOSTING_PLANS.map((plan) => {
            const activePrice =
              billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isFeatured = !!plan.featured;
            const isSelectedOnMobile = selectedMobileTab === plan.id;

            return (
              <div
                key={plan.id}
                className={`rounded-xl p-4 sm:p-5 lg:p-5 flex flex-col justify-between transition-all duration-200 ${
                  !isSelectedOnMobile ? 'hidden md:flex' : 'flex'
                } ${
                  isFeatured
                    ? 'bg-[#023324] text-white border border-emerald-400/35 shadow-xs relative ring-1 ring-emerald-500/25'
                    : 'bg-white text-[#141414] border border-neutral-200/90 shadow-2xs hover:border-[#023324]/40'
                }`}
              >
                <div>
                  {/* Title & Plan Badge */}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display font-bold text-[18px] sm:text-[19px] lg:text-[20px]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="bg-[#FFC700] text-[#141414] text-[9.5px] font-extrabold tracking-wider px-2 py-0.5 rounded uppercase">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-[12px] sm:text-[12.5px] leading-snug mb-3.5 min-h-[32px] ${
                      isFeatured ? 'text-white/80' : 'text-neutral-500'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Price Block with Strikethrough Regular Price + Savings */}
                  <div className="mb-3.5 pb-3.5 border-b border-current/10">
                    {billing === 'annual' && (
                      <div className="flex items-center gap-2 mb-1 text-[11.5px]">
                        <span
                          className={`line-through tabular-nums ${
                            isFeatured ? 'text-white/55' : 'text-neutral-400'
                          }`}
                        >
                          {plan.monthlyPrice}/mo
                        </span>
                        <span
                          className={`font-extrabold ${
                            isFeatured ? 'text-[#FFC700]' : 'text-[#00A859]'
                          }`}
                        >
                          {plan.savePercent}
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-extrabold text-[28px] sm:text-[30px] lg:text-[32px] leading-none tabular-nums">
                        {activePrice}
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
                        isFeatured ? 'text-white/70' : 'text-neutral-500'
                      }`}
                    >
                      {billing === 'annual'
                        ? plan.renewalNote
                        : 'Month-to-month flexible'}
                    </div>
                  </div>

                  {/* Resource Specs 2x2 Grid */}
                  <div
                    className={`grid grid-cols-2 gap-1.5 sm:gap-2 rounded-lg p-2.5 mb-4 text-[11.5px] sm:text-[12px] ${
                      isFeatured
                        ? 'bg-white/8 border border-white/10'
                        : 'bg-[#F7F8F7] border border-neutral-200/70'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Globe
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isFeatured ? 'text-[#FFC700]' : 'text-[#023324]'
                        }`}
                      />
                      <span className="font-semibold truncate">{plan.specs.websites}</span>
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <HardDrive
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isFeatured ? 'text-[#FFC700]' : 'text-[#023324]'
                        }`}
                      />
                      <span className="font-semibold truncate tabular-nums">
                        {plan.specs.storage}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Cpu
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isFeatured ? 'text-[#FFC700]' : 'text-[#023324]'
                        }`}
                      />
                      <span className="font-semibold truncate tabular-nums">
                        {plan.specs.compute}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Mail
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isFeatured ? 'text-[#FFC700]' : 'text-[#023324]'
                        }`}
                      />
                      <span className="font-semibold truncate tabular-nums">
                        {plan.specs.email}
                      </span>
                    </div>
                  </div>

                  {/* Top Key Features List (Clean, compact 5-6 points) */}
                  <ul className="space-y-2 mb-5">
                    {plan.featureGroups[0].items.concat(plan.featureGroups[1].items.slice(0, 2)).map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-2 text-[12.5px] leading-snug"
                      >
                        {item.included ? (
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#FFC700]' : 'text-[#00A859]'
                            }`}
                            strokeWidth={2.5}
                          />
                        ) : (
                          <Minus
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-white/35' : 'text-neutral-300'
                            }`}
                            strokeWidth={2.5}
                          />
                        )}
                        <span
                          className={
                            item.included
                              ? isFeatured
                                ? 'text-white/90'
                                : 'text-neutral-700'
                              : isFeatured
                              ? 'text-white/45 line-through'
                              : 'text-neutral-400 line-through'
                          }
                        >
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compact CTA Button */}
                <button
                  type="button"
                  onClick={() => onSelectPlan(`${plan.name} Plan`, `${activePrice}/mo`)}
                  className={`w-full min-h-[40px] sm:min-h-[42px] py-2.5 px-3.5 rounded-lg text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isFeatured
                      ? 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                      : 'bg-[#023324] hover:bg-[#044733] text-white'
                  }`}
                >
                  Choose {plan.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Comparison Toggle & Full Specification Table */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowFullComparison(!showFullComparison)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-[12.5px] font-bold text-[#023324] transition-colors cursor-pointer"
          >
            <span>{showFullComparison ? 'Hide Detailed Feature Matrix' : 'Compare All Plan Features & Specifications'}</span>
            <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showFullComparison ? 'rotate-90' : ''}`} />
          </button>
        </div>

        {showFullComparison && (
          <div className="mt-6 bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="bg-[#023324] text-white text-[12px] font-bold">
                    <th className="py-3 px-4">Feature / Specification</th>
                    <th className="py-3 px-3 text-center">Starter</th>
                    <th className="py-3 px-3 text-center bg-[#044733]">Business (Popular)</th>
                    <th className="py-3 px-3 text-center">Cloud Pro &amp; VPS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  <tr className="bg-[#F7F8F7] font-bold text-[#023324]">
                    <td colSpan={4} className="py-2 px-4 text-[11px] uppercase tracking-wider">
                      Storage &amp; Hardware Resources
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Websites Hosted</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">1 Website</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">Unlimited Websites</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Unlimited + KVM</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">NVMe SSD Storage</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">50 GB NVMe</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">150 GB NVMe</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">400 GB NVMe</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">RAM &amp; CPU Cores</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">1 GB · 1 vCPU</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">4 GB · 2 vCPU</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Dedicated ECC RAM</td>
                  </tr>
                  <tr className="bg-[#F7F8F7] font-bold text-[#023324]">
                    <td colSpan={4} className="py-2 px-4 text-[11px] uppercase tracking-wider">
                      Domains, SSL &amp; Bandwidth
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Free 1st-Year Domain</td>
                    <td className="py-2.5 px-3 text-center text-neutral-400">—</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#00A859] bg-emerald-50/40">Included Free (.com/.co)</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#00A859]">Included Free + WHOIS</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Bandwidth</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">100 GB Monthly</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">Unmetered</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">10 Gbps Uplink</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Automated Backups</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Weekly Backups</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#00A859] bg-emerald-50/40">Daily Backups &amp; 1-Click Restore</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#00A859]">Daily Off-Site Snapshots</td>
                  </tr>
                  <tr className="bg-[#F7F8F7] font-bold text-[#023324]">
                    <td colSpan={4} className="py-2 px-4 text-[11px] uppercase tracking-wider">
                      WordPress, AI &amp; Support
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Xeon AI Site Builder</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Starter AI Studio</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">Full AI Studio + Booking</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Enterprise AI Studio</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#141414]">Support SLA</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">24/7 Chat &amp; Tickets</td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#023324] bg-emerald-50/40">Priority 24/7 Specialist Desk</td>
                    <td className="py-2.5 px-3 text-center text-neutral-600">Dedicated Senior Engineer</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
