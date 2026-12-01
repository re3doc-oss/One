import React, { useState } from 'react';
import {
  ArrowRight,
  Search,
  Mail,
  Zap,
  TrendingUp,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/homepageData';

interface BentoGridSectionProps {
  onSelectFeature: (featureId: string) => void;
}

export const BentoGridSection: React.FC<BentoGridSectionProps> = ({
  onSelectFeature,
}) => {
  const [vpsOs, setVpsOs] = useState<'Ubuntu' | 'Debian' | 'Windows'>('Ubuntu');

  const osCommandMap = {
    Ubuntu: '$ ssh root@hostxeon · ubuntu-24.04-lts',
    Debian: '$ ssh root@hostxeon · debian-12-bookworm',
    Windows: 'rdp://vps-01.hostxeon · win-server-2022',
  };

  return (
    <section id="solutions" className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-[13px] font-bold text-[#023324] mb-1.5">
            Core Platform Architecture
          </p>
          <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
            Everything You Need To Build, Host, And Scale Online
          </h2>
        </div>

        {/* 1px Hairline Modular Tech Grid */}
        <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px shadow-xs">
          {/* Cell 01: Xeon AI Builder */}
          <div
            onClick={() => onSelectFeature('ai-builder')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('ai-builder')}
            className="bg-[#023324] text-white p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] cursor-pointer group hover:bg-[#033D2B] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#FFC700]">
                  01 / AI BUILDER
                </span>
                <ArrowRight className="w-4 h-4 text-[#FFC700] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                {BRAND_CONFIG.aiName} Website Builder
              </h3>
              <p className="text-[14px] text-white/80 leading-relaxed">
                Turn one plain-English prompt into a responsive, SEO-ready site
                with booking widgets and tailored copy in 18 seconds.
              </p>
            </div>

            <div className="mt-6 bg-[#011F16] border border-white/15 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11.5px] text-[#FFC700] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Prompt-to-Site
                </span>
                <span className="text-[#4ADE80]">Ready in 18s</span>
              </div>
              <div className="text-[12px] text-white/90 bg-white/5 rounded-lg px-3 py-2 border border-white/10">
                &ldquo;Modern restaurant website with table booking&rdquo;
              </div>
            </div>
          </div>

          {/* Cell 02: Managed WordPress */}
          <div
            onClick={() => onSelectFeature('showcase')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('showcase')}
            className="bg-white text-[#141414] p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] cursor-pointer group hover:bg-[#FAFBFB] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#023324]">
                  02 / WORDPRESS
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#023324] group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                Managed WordPress Stack
              </h3>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                Pre-tuned Nginx + Redis object caching, automated core patching,
                and 1-click staging built for WooCommerce speed.
              </p>
            </div>

            <div className="mt-6 bg-[#F7F8F7] border border-neutral-200 rounded-xl p-3.5 space-y-2 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-neutral-600 inline-flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#023324]" /> Page Load LCP
                </span>
                <span className="font-bold text-[#023324] tabular-nums">0.4s</span>
              </div>
              <div className="flex items-center justify-between border-t border-neutral-200/70 pt-2">
                <span className="text-neutral-600 inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-[#023324]" /> Core &amp; Plugins
                </span>
                <span className="font-bold text-[#00A859]">Auto-Synced</span>
              </div>
            </div>
          </div>

          {/* Cell 03: Root-Access VPS */}
          <div
            onClick={() => onSelectFeature('vps')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('vps')}
            className="bg-white text-[#141414] p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] hover:bg-[#FAFBFB] transition-colors cursor-pointer"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#023324]">
                  03 / CLOUD VPS
                </span>
                <div
                  className="inline-flex items-center gap-0.5 bg-[#F4F5F4] p-0.5 rounded-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  {(['Ubuntu', 'Debian', 'Windows'] as const).map((os) => (
                    <button
                      key={os}
                      type="button"
                      onClick={() => setVpsOs(os)}
                      className={`min-h-[34px] sm:min-h-0 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                        vpsOs === os
                          ? 'bg-[#023324] text-white'
                          : 'text-neutral-600 hover:text-[#141414]'
                      }`}
                    >
                      {os}
                    </button>
                  ))}
                </div>
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                Root-Access NVMe VPS
              </h3>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                Dedicated vCPU cores, ECC memory, 10 Gbps uplinks, and full SSH
                root permissions across UK, EU, and US nodes.
              </p>
            </div>

            <div className="mt-6 bg-[#0B1F18] text-white rounded-xl p-3.5 space-y-2">
              <div className="grid grid-cols-3 gap-2 text-center text-[11.5px]">
                <div className="bg-white/5 rounded-lg py-1.5 px-1">
                  <div className="text-white/60 text-[10px]">vCPU</div>
                  <div className="font-bold tabular-nums">4 Cores</div>
                </div>
                <div className="bg-white/5 rounded-lg py-1.5 px-1">
                  <div className="text-white/60 text-[10px]">RAM</div>
                  <div className="font-bold text-[#FFC700] tabular-nums">16 GB</div>
                </div>
                <div className="bg-white/5 rounded-lg py-1.5 px-1">
                  <div className="text-white/60 text-[10px]">NVMe</div>
                  <div className="font-bold text-[#4ADE80] tabular-nums">200 GB</div>
                </div>
              </div>
              <div className="font-mono text-[11px] text-emerald-300 truncate bg-black/40 rounded-lg px-2.5 py-1.5">
                {osCommandMap[vpsOs]}
              </div>
            </div>
          </div>

          {/* Cell 04: Cloud & Web Hosting */}
          <div
            onClick={() => onSelectFeature('pricing')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('pricing')}
            className="bg-white text-[#141414] p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] cursor-pointer group hover:bg-[#FAFBFB] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#023324]">
                  04 / WEB HOSTING
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#023324] group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                Cloud &amp; Web Hosting
              </h3>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                Starter, Business, and Cloud Pro tiers backed by RAID-10 NVMe
                storage, 99.9% SLA, and 30-day money-back protection.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-1.5 lg:gap-2 text-center">
              <div className="bg-[#F7F8F7] border border-neutral-200 rounded-xl py-2.5 px-1">
                <div className="text-[10.5px] lg:text-[11px] text-neutral-500">Starter</div>
                <div className="text-[12.5px] lg:text-[14px] font-extrabold text-[#141414] tabular-nums">
                  $2.49
                </div>
              </div>
              <div className="bg-[#FFC700] rounded-xl py-2.5 px-1 text-[#141414]">
                <div className="text-[10.5px] lg:text-[11px] font-bold">Business</div>
                <div className="text-[12.5px] lg:text-[14px] font-extrabold tabular-nums">
                  $4.99
                </div>
              </div>
              <div className="bg-[#F7F8F7] border border-neutral-200 rounded-xl py-2.5 px-1">
                <div className="text-[10.5px] lg:text-[11px] text-neutral-500">Cloud Pro</div>
                <div className="text-[12.5px] lg:text-[14px] font-extrabold text-[#141414] tabular-nums">
                  $11.99
                </div>
              </div>
            </div>
          </div>

          {/* Cell 05: Domain Registration */}
          <div
            onClick={() => onSelectFeature('domain-search')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('domain-search')}
            className="bg-white text-[#141414] p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] cursor-pointer group hover:bg-[#FAFBFB] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#023324]">
                  05 / DOMAINS
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#023324] group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                Instant Domain Registration
              </h3>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                Register .com, .io, .co, and .ai domains with WHOIS privacy,
                DNSSEC routing, and free first-year inclusion on Business plans.
              </p>
            </div>

            <div className="mt-6 bg-[#FFFDF2] border border-[#F3E299] rounded-xl p-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#141414] truncate">
                <Search className="w-4 h-4 text-[#023324] shrink-0" /> yourbrand.com
              </span>
              <span className="text-[12.5px] font-extrabold text-[#00A859] tabular-nums shrink-0">
                $7.99/yr
              </span>
            </div>
          </div>

          {/* Cell 06: Business Email & SEO */}
          <div
            onClick={() => onSelectFeature('email')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectFeature('email')}
            className="bg-[#F7F8F7] text-[#141414] p-5 md:p-4 lg:p-7 xl:p-8 flex flex-col justify-between md:min-h-[275px] lg:min-h-[305px] cursor-pointer group hover:bg-[#F0F2F0] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3.5">
                <span className="font-mono text-[12px] font-bold text-[#023324]">
                  06 / EMAIL &amp; SEO
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#023324] group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-display font-bold text-[20px] xl:text-[22px] leading-snug mb-2">
                Branded Email &amp; SEO Tools
              </h3>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                Launch custom @yourdomain.com mailboxes alongside automated
                XML sitemaps, schema markup, and Free SSL encryption.
              </p>
            </div>

            <div className="mt-6 bg-white border border-neutral-200 rounded-xl p-3.5 flex items-center justify-between gap-2 text-[12px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#141414] truncate">
                <Mail className="w-3.5 h-3.5 text-[#023324] shrink-0" /> you@brand.com
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[#00A859] shrink-0">
                <TrendingUp className="w-3.5 h-3.5" /> SEO Indexed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
