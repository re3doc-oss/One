import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  ArrowRight,
  Zap,
  Server,
  Headphones,
  Lock,
  Search,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/homepageData';

interface HeroSectionProps {
  onSearchDomain: (query: string) => void;
  onScrollToSection: (id: string) => void;
}

const HERO_TLD_OPTIONS = [
  { tld: '.com', price: '$7.99/yr' },
  { tld: '.io', price: '$24.99/yr' },
  { tld: '.co', price: '$9.99/yr' },
  { tld: '.net', price: '$11.49/yr' },
  { tld: '.ai', price: '$49.99/yr' },
];

export const VerifiedRatingStars: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
  const boxSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-[18px] h-[18px]';
  const starSize = size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3';

  return (
    <div className="inline-flex items-center gap-[2px]">
      {[0, 1, 2, 3, 4].map((idx) => (
        <span
          key={idx}
          className={`${boxSize} bg-[#00B67A] flex items-center justify-center rounded-[2px]`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="white"
            className={starSize}
            aria-hidden="true"
          >
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
          </svg>
        </span>
      ))}
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearchDomain,
  onScrollToSection,
}) => {
  const [domainQuery, setDomainQuery] = useState('');

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchDomain(domainQuery.trim() || 'yourbrand.com');
  };

  const trustPillars = [
    {
      icon: Server,
      title: '99.9% Uptime SLA',
      subtitle: 'Redundant UK, EU & US cloud nodes',
    },
    {
      icon: Zap,
      title: 'High-Speed NVMe SSD',
      subtitle: 'Up to 10x faster page loads & I/O',
    },
    {
      icon: Lock,
      title: 'Free SSL & Backups',
      subtitle: 'Automated encryption & daily shields',
    },
    {
      icon: Headphones,
      title: '24/7 Expert Support',
      subtitle: 'Live engineers in under 60 seconds',
    },
  ];

  return (
    <section id="top" className="w-full">
      {/* Dark Forest Green Hero Banner */}
      <div
        className="w-full relative overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 68% 82% at 50% 40%, #085139 0%, #023324 58%, #012117 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-12 flex flex-col items-center text-center relative z-10">
          {/* Angled Campaign Emblem */}
          <div className="mb-4 sm:mb-6 select-none">
            <div className="inline-flex flex-col items-center bg-[#FFC700] px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-xl -rotate-[2.5deg] shadow-[0_14px_32px_rgba(0,0,0,0.35)] border-2 border-[#141414]/10">
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#141414]/80 mb-0.5">
                {BRAND_CONFIG.campaignBadgeTop}
              </span>
              <span className="font-display font-black text-[#141414] text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.9] tracking-[-0.04em] tabular-nums">
                {BRAND_CONFIG.campaignBadgeSub}
              </span>
            </div>
          </div>

          <p className="text-[#FFC700] text-[13px] sm:text-[15px] font-semibold tracking-tight mb-2">
            {BRAND_CONFIG.name} — Hosting, Domains &amp; {BRAND_CONFIG.aiName}
          </p>

          <h1 className="font-display font-extrabold text-white text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[50px] leading-[1.1] lg:leading-[1.08] tracking-[-0.028em] mb-4 max-w-4xl lg:max-w-6xl lg:whitespace-nowrap text-balance">
            Launch Your Website In Minutes, Not Days
          </h1>

          <p className="text-white/90 text-[14.5px] sm:text-[16.5px] lg:text-[17px] leading-relaxed mb-6 sm:mb-8 max-w-2xl">
            Claim your domain, build your site with {BRAND_CONFIG.aiName}, or scale
            on Managed WordPress and root-access VPS.
          </p>

          {/* Hero Domain Search Bar + TLD Pricing Strip */}
          <div id="domain-search" className="w-full max-w-[840px] mb-7">
            <form
              onSubmit={handleDomainSearch}
              className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-0 bg-white rounded-xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.35)] border border-white/20"
            >
              <div className="flex items-center flex-1 min-w-0">
                <Search className="w-5 h-5 text-neutral-400 shrink-0 ml-2.5 sm:ml-3 mr-2.5 sm:mr-3" />
                <input
                  type="text"
                  value={domainQuery}
                  onChange={(e) => setDomainQuery(e.target.value)}
                  placeholder="Type your desired domain (e.g. mybrand.com)"
                  className="flex-1 bg-transparent text-[16px] sm:text-[15px] text-[#141414] placeholder:text-neutral-400 focus:outline-none min-w-0 py-2.5 pr-2"
                />
              </div>
              <button
                type="submit"
                className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-7 py-3 rounded-lg transition-colors shrink-0 w-full sm:w-auto cursor-pointer"
              >
                Search Domain
              </button>
            </form>

            {/* TLD Extensions with Prices directly inside Hero */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {HERO_TLD_OPTIONS.map((item) => (
                <button
                  key={item.tld}
                  type="button"
                  onClick={() => {
                    const base = (domainQuery.trim() || 'yourbrand').split('.')[0];
                    onSearchDomain(`${base}${item.tld}`);
                  }}
                  className="min-h-[40px] inline-flex items-center gap-2 bg-[#043D2C]/90 hover:bg-[#06523B] border border-emerald-400/25 rounded-lg px-3.5 py-1.5 transition-colors cursor-pointer"
                >
                  <span className="text-[13px] font-extrabold text-[#FFC700]">
                    {item.tld}
                  </span>
                  <span className="text-[12.5px] font-semibold text-white tabular-nums">
                    {item.price}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto max-w-sm sm:max-w-none">
            <button
              type="button"
              onClick={() => onScrollToSection('pricing')}
              className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-7 py-3 rounded-lg transition-colors shadow-sm cursor-pointer text-center"
            >
              Explore Hosting Plans
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection('ai-builder')}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/25 font-semibold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer"
            >
              Try {BRAND_CONFIG.aiName} Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-white/85">
            <Check className="w-4 h-4 text-[#4ADE80]" strokeWidth={2.5} />
            <span>30-day risk-free money-back guarantee · Free SSL included</span>
          </div>
        </div>

        {/* Bottom Verified Rating Strip */}
        <div className="w-full bg-[#012218]/90 border-t border-white/10 py-3.5 px-4 relative z-10">
          <div className="max-w-[1360px] mx-auto px-0 lg:px-6 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-white text-[12.5px] sm:text-[13px]">
            <span className="font-semibold">Rated Great 4.8 / 5</span>
            <VerifiedRatingStars size="md" />
            <span className="text-white/85 tabular-nums">
              18,400+ verified customer reviews
            </span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#4ADE80]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Est. 2015 · UK Registered Cloud Host
            </span>
          </div>
        </div>
      </div>

      {/* Redesigned 4-Pillar Architectural Trust Badge Strip */}
      <div className="w-full bg-[#F7F8F7] border-b border-neutral-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-xl border border-neutral-200/80 px-3.5 py-3 lg:px-5 lg:py-4 flex items-center gap-3 lg:gap-4 shadow-2xs"
                >
                  <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] lg:text-[14px] font-bold text-[#141414] leading-tight">
                      {pillar.title}
                    </div>
                    <div className="text-[11.5px] lg:text-[12.5px] text-neutral-500 mt-0.5 leading-snug">
                      {pillar.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
