import React, { useState } from 'react';
import { Sparkles, Check, X, Monitor, Smartphone, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../data/homepageData';
import { AiBuilderPromptSection } from '../AiBuilderPromptSection';

interface AiBuilderPageProps {
  onAddToCart: (label: string, price: string, category?: 'hosting' | 'domain' | 'vps' | 'addon') => void;
}

interface TemplateItem {
  id: string;
  category: string;
  name: string;
  headline: string;
  description: string;
  accent: string;
  bg: string;
  features: string[];
}

const AI_TEMPLATES: TemplateItem[] = [
  {
    id: 'bistro',
    category: 'Hospitality',
    name: 'Bistro Verde',
    headline: 'Wood-Fired Dining & Instant Table Booking',
    description:
      'Includes seasonal menu blocks, live reservation calendar, and Google Maps footer.',
    accent: '#FFC700',
    bg: '#1F1B18',
    features: ['Live Table Reservation', 'Interactive Menu', 'Mobile-First Booking'],
  },
  {
    id: 'northstar',
    category: 'Consulting & Finance',
    name: 'Northstar Advisory',
    headline: 'Modern Accounting & Tax Advisory Portal',
    description:
      'Client consultation scheduler, service tiers, and verified trust testimonials.',
    accent: '#4ADE80',
    bg: '#023324',
    features: ['Consultation Scheduler', 'Service Tier Grid', 'Lead Capture Form'],
  },
  {
    id: 'kinetix',
    category: 'SaaS & Tech',
    name: 'Kinetix Cloud',
    headline: 'Developer Product Launch & Pricing Showcase',
    description:
      'High-conversion SaaS hero, feature bento grid, and annual/monthly pricing toggle.',
    accent: '#FFC700',
    bg: '#101828',
    features: ['API Spec Cards', 'Pricing Toggle', 'Changelog & FAQ'],
  },
  {
    id: 'atelier',
    category: 'Online Store',
    name: 'Atelier Goods',
    headline: 'Minimalist Storefront With Instant Checkout',
    description:
      'Catalog filtering, quick-view product drawer, and Stripe/PayPal ready cart.',
    accent: '#F59E0B',
    bg: '#2A231E',
    features: ['Product Filtering', 'Slide-Out Cart', 'Order Tracking Ready'],
  },
];

export const AiBuilderPage: React.FC<AiBuilderPageProps> = ({ onAddToCart }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateItem | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="w-full bg-white">
      {/* Dedicated Light Editorial Xeon AI Hero */}
      <section className="w-full bg-white border-b border-neutral-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>{BRAND_CONFIG.aiName} Website Studio</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Prompt-to-Site in 18s</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">SEO + SSL Included</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-5 text-balance">
              From A Single Sentence To A Published Website
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] leading-relaxed mb-7 sm:mb-8 max-w-xl">
              Describe your business or paste your current URL.{' '}
              {BRAND_CONFIG.aiName} builds complete pages, tailored copy, booking
              widgets, and responsive layouts ready for custom domain launch.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('ai-builder')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#023324] hover:bg-[#044733] text-white font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Try Prompt Generator
                <ArrowRight className="w-4 h-4 text-[#FFC700]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('ai-blueprints')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="min-h-[46px] bg-[#F7F8F7] hover:bg-neutral-100 border border-neutral-300 text-[#141414] font-semibold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Browse Blueprints
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#F7F8F7] border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3.5">
                <span className="font-display font-bold text-[15px] text-[#141414]">
                  How {BRAND_CONFIG.aiName} Works
                </span>
                <span className="text-[12px] font-bold text-[#023324]">
                  No coding required
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    step: '01.',
                    title: 'Describe your business or paste your URL',
                    desc: 'Share your industry, services, and goals in plain English.',
                  },
                  {
                    step: '02.',
                    title: 'Generate custom pages, copy & structure',
                    desc: 'Receive balanced typography, sections, forms, and SEO metadata.',
                  },
                  {
                    step: '03.',
                    title: 'Publish on HostXeon NVMe hosting',
                    desc: 'Connect your custom domain with automatic SSL and daily backups.',
                  },
                ].map((row) => (
                  <div
                    key={row.step}
                    className="bg-white border border-neutral-200 rounded-xl p-4 flex items-start gap-3.5"
                  >
                    <span className="font-display font-extrabold text-[15px] text-[#023324] tabular-nums shrink-0 mt-0.5">
                      {row.step}
                    </span>
                    <div>
                      <div className="font-display font-bold text-[14.5px] text-[#141414]">
                        {row.title}
                      </div>
                      <p className="text-[13px] text-neutral-600 mt-0.5">
                        {row.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Builder Section */}
      <AiBuilderPromptSection />

      {/* Industry Template Gallery */}
      <section id="ai-blueprints" className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[13px] font-bold text-[#023324] mb-1.5">
                {BRAND_CONFIG.aiName} Template Gallery
              </p>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414]">
                Launch With A Tailored Starting Blueprint
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onAddToCart(`${BRAND_CONFIG.aiName} + Business Hosting`, '$4.99/mo', 'hosting')
              }
              className="min-h-[44px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13.5px] px-5 py-2.5 rounded-lg cursor-pointer self-start whitespace-nowrap"
            >
              Get {BRAND_CONFIG.aiName} Suite ($4.99/mo)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AI_TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
              >
                <div
                  className="p-6 text-white min-h-[190px] flex flex-col justify-between"
                  style={{ backgroundColor: tpl.bg }}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-white/75">
                      {tpl.category}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: tpl.accent }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {BRAND_CONFIG.aiName} Ready
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-[22px] leading-tight">
                      {tpl.name}
                    </div>
                    <p className="text-[13px] text-white/80 mt-1">{tpl.headline}</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-[13px] text-neutral-600 mb-4">
                      {tpl.description}
                    </p>
                    <div className="flex flex-wrap gap-3 text-[12px] text-[#023324] font-medium mb-6">
                      {tpl.features.map((f) => (
                        <span key={f} className="inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-[#00A859]" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => {
                        setViewportMode('desktop');
                        setSelectedTemplate(tpl);
                      }}
                      className="min-h-[40px] bg-[#023324] hover:bg-[#044733] text-white font-semibold text-[12.5px] px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Live Preview
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart(`${tpl.name} (${BRAND_CONFIG.aiName} Plan)`, '$4.99/mo', 'hosting')
                      }
                      className="min-h-[40px] bg-[#F7F8F7] hover:bg-[#FFC700] text-[#141414] font-semibold text-[12.5px] px-4 py-2 rounded-lg border border-neutral-200 cursor-pointer inline-flex items-center gap-1"
                    >
                      Use Blueprint
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Live Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 mb-5">
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#141414]">
                  {selectedTemplate.name} — {BRAND_CONFIG.aiName} Preview
                </h3>
                <p className="text-xs text-neutral-500">
                  {selectedTemplate.category} · SEO Ready · SSL Included
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center p-1 bg-neutral-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    aria-label="Desktop preview"
                    className={`p-1.5 rounded-md cursor-pointer ${
                      viewportMode === 'desktop' ? 'bg-white shadow-xs text-[#023324]' : 'text-neutral-500'
                    }`}
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    aria-label="Mobile preview"
                    className={`p-1.5 rounded-md cursor-pointer ${
                      viewportMode === 'mobile' ? 'bg-white shadow-xs text-[#023324]' : 'text-neutral-500'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTemplate(null)}
                  aria-label="Close template preview"
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex justify-center bg-neutral-100 rounded-xl p-3 sm:p-6">
              <div
                className={`rounded-xl overflow-hidden text-white p-5 sm:p-6 transition-all shadow-lg ${
                  viewportMode === 'mobile' ? 'w-full max-w-[300px]' : 'w-full'
                }`}
                style={{ backgroundColor: selectedTemplate.bg }}
              >
                <div className="flex items-center justify-between text-[11px] border-b border-white/15 pb-3 mb-5">
                  <span className="font-bold">{selectedTemplate.name}</span>
                  <span style={{ color: selectedTemplate.accent }}>
                    {selectedTemplate.category}
                  </span>
                </div>
                <h4 className="font-display font-extrabold text-[24px] leading-tight mb-2">
                  {selectedTemplate.headline}
                </h4>
                <p className="text-[13px] text-white/80 mb-5">
                  {selectedTemplate.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                  {selectedTemplate.features.map((feat) => (
                    <div
                      key={feat}
                      className="bg-white/10 rounded-lg px-3 py-2 text-[11.5px] font-medium"
                    >
                      {feat}
                    </div>
                  ))}
                </div>
                <span
                  className="inline-block px-4 py-2 rounded-md text-[12px] font-bold text-[#141414]"
                  style={{ backgroundColor: selectedTemplate.accent }}
                >
                  Get Started
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedTemplate(null)}
                className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-[#141414] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(
                    `${selectedTemplate.name} (${BRAND_CONFIG.aiName})`,
                    '$4.99/mo',
                    'hosting'
                  );
                  setSelectedTemplate(null);
                }}
                className="bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-xs px-5 py-2.5 rounded-lg cursor-pointer"
              >
                Launch with {selectedTemplate.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
