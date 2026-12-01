import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Server,
  Cpu,
  Zap,
  Sparkles,
  Check,
  ArrowRight,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/homepageData';

interface ShowcaseCarouselProps {
  onStartTrial: () => void;
  onSeeFeatures: () => void;
}

type ShowcaseCategory = 'ai' | 'wordpress' | 'vps' | 'agency';

interface ShowcaseSite {
  id: ShowcaseCategory;
  tabLabel: string;
  title: string;
  category: string;
  tagline: string;
  highlights: string[];
  renderPreview: () => React.ReactNode;
}

const SHOWCASE_SITES: ShowcaseSite[] = [
  {
    id: 'ai',
    tabLabel: 'AI Website Builder',
    title: 'Prompt-To-Site · Bistro Verde',
    category: 'AI Website Builder Showcase',
    tagline:
      'Generated in 18 seconds from a single prompt: "Creating a modern restaurant website with a booking system."',
    highlights: [
      'Prompt-to-layout, copy & custom visual structure',
      'Built-in table reservation & contact widgets',
      'Instant publishing with automated SEO tags',
    ],
    renderPreview: () => (
      <div className="w-full min-h-full bg-[#FAF8F5] flex flex-col justify-between p-6 text-[#2C2A27]">
        <div className="flex items-center justify-between text-[10px] font-semibold tracking-widest uppercase border-b border-[#E7E2DA] pb-2.5">
          <span>BISTRO VERDE</span>
          <span className="inline-flex items-center gap-1 text-[#023324] text-[10px] font-bold">
            <Sparkles className="w-3 h-3 text-[#D97706]" />{' '}
            {BRAND_CONFIG.aiName}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center my-auto py-3">
          <div className="sm:col-span-6 space-y-2.5">
            <div className="font-display text-[22px] sm:text-[26px] leading-[1.06] font-bold tracking-tight">
              Reserve your
              <br />
              table tonight
            </div>
            <p className="text-[11px] text-neutral-600 leading-relaxed">
              Wood-fired dishes, live seating availability, and instant SMS or
              email confirmation.
            </p>
            <span className="inline-block bg-[#023324] text-white text-[10px] font-semibold px-3.5 py-1.5 rounded">
              Book 7:30 PM
            </span>
          </div>
          <div className="sm:col-span-6 min-h-[150px] sm:h-[170px] rounded-xl bg-[#241E1A] text-white p-4 flex flex-col justify-between shadow-lg">
            <div className="text-[9px] text-[#FFC700] uppercase font-bold tracking-wider">
              Live Reservation Widget
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="bg-white/10 px-3 py-1.5 rounded">
                2 Guests · Tonight
              </div>
              <div className="bg-white/10 px-3 py-1.5 rounded">
                Main Dining Room · 7:30 PM
              </div>
            </div>
            <div className="bg-[#FFC700] text-[#141414] text-center py-1.5 rounded text-[10px] font-bold">
              Instant Confirm
            </div>
          </div>
        </div>
        <div className="flex justify-between text-[9px] text-neutral-500 border-t border-[#E7E2DA] pt-2">
          <span>Prompt-to-Site Generation</span>
          <span>SEO Ready · Free SSL</span>
        </div>
      </div>
    ),
  },
  {
    id: 'wordpress',
    tabLabel: 'WordPress Hosting',
    title: 'Managed WordPress · Performance Stack',
    category: 'WordPress Hosting Showcase',
    tagline:
      'Purpose-built WordPress infrastructure featuring layered Nginx + Redis caching, automated core updates, and 1-click staging.',
    highlights: [
      'Sub-400ms LCP with Redis object & page cache',
      'Automated core, theme & security patching',
      'WooCommerce-ready with specialized WP support',
    ],
    renderPreview: () => (
      <div className="w-full min-h-full grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
        <div
          className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between text-white relative gap-3"
          style={{
            background: 'linear-gradient(160deg, #1E3A5F 0%, #12243B 100%)',
          }}
        >
          <div className="flex items-center justify-between text-[10px] tracking-widest uppercase font-semibold">
            <span>WORDPRESS PRO</span>
            <span className="text-white/80">WP 6.7 · PHP 8.3</span>
          </div>
          <div className="my-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[10px] text-[#4ADE80] font-bold">
              <Zap className="w-3.5 h-3.5" /> 0.4s Page Load Time
            </div>
            <div className="font-display text-[21px] sm:text-[24px] leading-[1.08] font-bold">
              Managed WordPress
              <br />
              Built for Speed
            </div>
          </div>
          <div className="text-[9.5px] text-white/75">
            Auto-Updates · Edge Caching · 1-Click Staging
          </div>
        </div>
        <div className="sm:col-span-5 bg-[#111927] text-white/85 p-5 flex flex-col justify-between text-[10px] gap-3">
          <div className="space-y-3 font-medium">
            <div className="text-white font-bold border-b border-white/10 pb-1.5">
              Active Stack Diagnostics
            </div>
            <div className="flex justify-between">
              <span>Nginx FastCGI</span>
              <span className="text-[#4ADE80] font-bold">ON</span>
            </div>
            <div className="flex justify-between">
              <span>Redis Object</span>
              <span className="text-[#4ADE80] font-bold">ON</span>
            </div>
            <div className="flex justify-between">
              <span>Daily Snapshot</span>
              <span className="text-[#4ADE80] font-bold">Synced</span>
            </div>
            <div className="flex justify-between">
              <span>Malware Shield</span>
              <span className="text-[#4ADE80] font-bold">Clean</span>
            </div>
          </div>
          <div className="border-t border-white/15 pt-2.5">
            <span className="text-[9px] uppercase tracking-wider text-[#FFC700] font-bold">
              WooCommerce Ready →
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'vps',
    tabLabel: 'VPS Hosting',
    title: 'Enterprise VPS · Dedicated Root Node',
    category: 'VPS Hosting Showcase',
    tagline:
      'Isolated virtual private servers engineered for high-traffic sites, Node.js/Python apps, and developers requiring full root control.',
    highlights: [
      'Dedicated vCPU cores & ECC DDR5 RAM',
      'Full root SSH access & custom OS templates',
      'Instant vertical scaling with 99.9% SLA',
    ],
    renderPreview: () => (
      <div className="w-full min-h-full bg-[#091D16] flex flex-col justify-between p-6 text-white">
        <div className="flex items-center justify-between text-[10px] font-bold">
          <span className="inline-flex items-center gap-1.5 text-[#FFC700]">
            <Server className="w-3.5 h-3.5" /> HOSTXEON VPS CLUSTER
          </span>
          <span className="text-[#4ADE80] text-[10px]">Root SSH Enabled</span>
        </div>
        <div className="my-auto space-y-3">
          <div className="font-display font-bold text-[24px] leading-[1.1] tracking-tight">
            Dedicated Power.
            <br />
            Full Root Control.
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5 text-[10px] pt-1">
            <div className="bg-white/10 rounded-lg p-2 sm:p-2.5">
              <div className="text-white/60 text-[8.5px]">vCPU</div>
              <div className="font-bold text-[#FFC700] text-[12px] sm:text-[14px] tabular-nums">
                8 Cores
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-2 sm:p-2.5">
              <div className="text-white/60 text-[8.5px]">Memory</div>
              <div className="font-bold text-white text-[12px] sm:text-[14px] tabular-nums">
                32 GB
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-2 sm:p-2.5">
              <div className="text-white/60 text-[8.5px]">Storage</div>
              <div className="font-bold text-[#4ADE80] text-[12px] sm:text-[14px] tabular-nums">
                400 GB NVMe
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/10 text-[9px] text-white/70 font-mono">
          <span>ubuntu-24.04-lts · docker · nginx</span>
          <span className="inline-flex items-center gap-1 text-[#4ADE80]">
            <Cpu className="w-3 h-3" /> 99.9% SLA
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'agency',
    tabLabel: 'Cloud & SEO',
    title: 'Cloud Pro · Ridge Architecture',
    category: 'Cloud Hosting & SEO Showcase',
    tagline:
      'Multi-site cloud hosting paired with automated SEO visibility audits, free SSL certificates, and daily snapshots.',
    highlights: [
      'Auto-generated XML sitemaps & meta schema',
      'Seamless upgrade from Starter to Cloud Pro',
      'UK, EU & US edge nodes included',
    ],
    renderPreview: () => (
      <div className="w-full min-h-full bg-[#1C140F] text-[#F5EDE4] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider">
          <span className="font-bold">Ridge Studio</span>
          <span className="text-[#FFC700] font-bold">Technical SEO Active</span>
        </div>
        <div className="my-auto space-y-2.5">
          <div className="text-[9.5px] uppercase tracking-widest text-[#E0A96D]">
            Hosted on {BRAND_CONFIG.name} Cloud Pro
          </div>
          <div className="font-display font-bold text-[24px] leading-tight">
            Architectural clarity
            <br />
            built to rank on search
          </div>
          <span className="inline-block bg-[#FFC700] text-[#141414] font-bold text-[9.5px] px-3 py-1 rounded">
            Explore Portfolio
          </span>
        </div>
        <div className="text-[9px] text-[#B8A99A]">
          Custom domain · Free SSL · Automated SEO
        </div>
      </div>
    ),
  },
];

export const ShowcaseCarousel: React.FC<ShowcaseCarouselProps> = ({
  onStartTrial,
  onSeeFeatures,
}) => {
  const [activeId, setActiveId] = useState<ShowcaseCategory>('ai');
  const [modalOpen, setModalOpen] = useState(false);

  const activeShowcase =
    SHOWCASE_SITES.find((s) => s.id === activeId) || SHOWCASE_SITES[0];

  return (
    <section id="showcase" className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-[12.5px] sm:text-[13px] font-bold text-[#023324] mb-2">
              Interactive Product Stage
            </p>
            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
              Explore AI Builder, WordPress &amp; VPS In Action
            </h2>
          </div>

          {/* Segmented Tabs (Horizontally Scrollable Strip on Mobile) */}
          <div className="flex items-center gap-1 p-1.5 bg-[#F4F5F4] rounded-xl border border-neutral-200 self-start xl:self-auto max-w-full overflow-x-auto no-scrollbar">
            {SHOWCASE_SITES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeId === item.id
                    ? 'bg-[#023324] text-white shadow-xs'
                    : 'text-neutral-700 hover:text-[#141414]'
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Layered 2-Column Main Stage */}
        <div className="rounded-2xl bg-[#F6F7F6] border border-neutral-200 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Interactive Preview Frame (7 cols) */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full min-h-[280px] sm:min-h-[340px] lg:h-[360px] rounded-xl overflow-hidden border border-neutral-200 shadow-lg text-left hover:shadow-xl transition-shadow cursor-pointer flex items-stretch bg-white"
            >
              {activeShowcase.renderPreview()}
            </button>
          </div>

          {/* Right Specifications & Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-5 lg:px-2">
            <div>
              <div className="text-[12.5px] font-bold text-[#023324] mb-1.5">
                {activeShowcase.category}
              </div>
              <h3 className="font-display font-bold text-[24px] lg:text-[26px] text-[#141414] leading-snug mb-2.5">
                {activeShowcase.title}
              </h3>
              <p className="text-[14px] lg:text-[15px] text-neutral-600 leading-relaxed">
                {activeShowcase.tagline}
              </p>
            </div>

            <ul className="space-y-3">
              {activeShowcase.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] lg:text-[14px] font-medium text-[#1F2937]"
                >
                  <Check
                    className="w-4 h-4 text-[#00A859] shrink-0 mt-0.5"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartTrial}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13.5px] px-5 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="min-h-[46px] bg-white hover:bg-neutral-50 text-[#141414] font-semibold text-[13.5px] px-5 py-3 rounded-lg border border-neutral-300 transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Expand Preview
              </button>
              <button
                type="button"
                onClick={onSeeFeatures}
                className="min-h-[40px] text-[13.5px] font-semibold text-[#023324] hover:underline cursor-pointer whitespace-nowrap text-center sm:text-left"
              >
                View Infrastructure
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Preview Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-neutral-200">
            <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold text-[#023324]">
                  {activeShowcase.category}
                </div>
                <h3 className="font-display font-bold text-lg text-[#141414]">
                  {activeShowcase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close preview"
                className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-neutral-50">
              <div className="min-h-[260px] sm:min-h-[320px] rounded-xl overflow-hidden border border-neutral-200 shadow-sm flex items-stretch">
                {activeShowcase.renderPreview()}
              </div>
              <p className="text-[13.5px] text-neutral-600 mt-4">
                {activeShowcase.tagline}
              </p>
            </div>
            <div className="px-5 sm:px-6 py-4 border-t border-neutral-200 flex flex-wrap items-center justify-end gap-3 bg-white">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onStartTrial();
                }}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-xs font-bold text-[#141414] cursor-pointer"
              >
                Launch this on {BRAND_CONFIG.name}
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
