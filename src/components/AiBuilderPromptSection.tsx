import React, { useState } from 'react';
import { ArrowRight, X, Check, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../data/homepageData';

const PROMPT_PRESETS = [
  'Modern restaurant website with online table booking',
  'Managed WordPress & WooCommerce fashion store',
  'SaaS developer dashboard & cloud VPS landing page',
  'Local consulting firm with appointment scheduling',
];

export const AiBuilderPromptSection: React.FC = () => {
  const [mode, setMode] = useState<'describe' | 'modernize'>('describe');
  const [prompt, setPrompt] = useState('');
  const [generatedSite, setGeneratedSite] = useState<{
    title: string;
    subtitle: string;
    cta: string;
    mode: 'describe' | 'modernize';
  } | null>(null);

  const placeholderText =
    mode === 'describe'
      ? 'Creating a modern restaurant website with a booking system'
      : 'Enter your current website URL (e.g. www.yourcompany.com) and describe what you want to refresh';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = prompt.trim();
    if (mode === 'describe') {
      const displayTitle = raw
        ? raw.length > 48
          ? `${raw.slice(0, 48)}...`
          : raw
        : 'Modern Restaurant Website & Table Booking';
      setGeneratedSite({
        title: displayTitle,
        subtitle: `${BRAND_CONFIG.aiName} generated a launch-ready homepage, seasonal menu, and live table booking system in seconds.`,
        cta: 'Book a Table',
        mode,
      });
    } else {
      setGeneratedSite({
        title: raw || 'www.yourcompany.com — Redesigned Preview',
        subtitle:
          'Your existing content has been restructured into a fast, mobile-first layout.',
        cta: 'Get in Touch',
        mode,
      });
    }
  };

  return (
    <section
      id="ai-builder"
      className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10"
      style={{
        background:
          'radial-gradient(ellipse 75% 80% at 50% 35%, #054430 0%, #022C1F 65%, #011F15 100%)',
      }}
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
        {/* Left 5 Columns: Copy & Mode Controls */}
        <div className="lg:col-span-5 text-center lg:text-left">
          <p className="text-[#FFC700] text-[13px] font-bold mb-2">
            {BRAND_CONFIG.aiName} Website Builder
          </p>

          <h2 className="font-display font-extrabold text-white text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] mb-4 text-balance">
            Build Your Dream Website With AI Magic
          </h2>

          <p className="text-white/85 text-[15px] sm:text-[16px] leading-[1.6] max-w-xl mx-auto lg:mx-0 mb-7">
            Describe your business vision and watch {BRAND_CONFIG.aiName} generate
            custom layouts, tailored copy, and SEO structure in seconds—no coding
            or credit card required.
          </p>

          {/* Segmented Mode Buttons */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-5">
            <button
              type="button"
              onClick={() => setMode('describe')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'describe'
                  ? 'bg-[#FFC700] text-[#141414]'
                  : 'bg-[#043626] text-white/90 border border-white/20 hover:bg-[#064531]'
              }`}
            >
              Describe your idea
            </button>
            <button
              type="button"
              onClick={() => setMode('modernize')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'modernize'
                  ? 'bg-[#FFC700] text-[#141414]'
                  : 'bg-[#043626] text-white/90 border border-white/20 hover:bg-[#064531]'
              }`}
            >
              Modernize my site
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[12.5px] text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#4ADE80]" /> Ready in 18 seconds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#4ADE80]" /> Responsive &amp; SEO Ready
            </span>
          </div>
        </div>

        {/* Right 7 Columns: Interactive Prompt Studio */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-5 sm:p-6 shadow-2xl text-left"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#023324]">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                {mode === 'describe' ? 'AI Site Generator' : 'AI Website Redesign'}
              </span>
              <span className="text-[11.5px] text-neutral-500">
                Free Live Draft Preview
              </span>
            </div>

            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={placeholderText}
              className="w-full resize-none text-[16px] sm:text-[15px] text-[#141414] placeholder:text-neutral-400 focus:outline-none leading-relaxed"
            />
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-3 border-t border-neutral-100 mt-2">
              <div className="flex flex-wrap items-center gap-2">
                {mode === 'describe' &&
                  PROMPT_PRESETS.slice(0, 2).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPrompt(preset)}
                      className="min-h-[36px] text-[12px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-3 py-1.5 rounded-md transition-colors cursor-pointer text-left"
                    >
                      {preset}
                    </button>
                  ))}
              </div>
              <button
                type="submit"
                className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-5 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Generate Free Preview
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <p className="text-[11.5px] text-white/65 leading-relaxed mt-3 text-center lg:text-left">
            This tool uses AI to generate layout structure and draft copy. By using{' '}
            {BRAND_CONFIG.aiName} Website Builder, you agree to our{' '}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('faq');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = '#/support';
                }
              }}
              className="underline hover:text-white cursor-pointer"
            >
              Terms of Service
            </button>{' '}
            and acknowledge our{' '}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('faq');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = '#/support';
                }
              }}
              className="underline hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </div>

      {/* Interactive Generated Website Draft Modal */}
      {generatedSite && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#FFC700] flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-[#141414]" />
                </span>
                <span className="font-display font-bold text-sm text-[#141414]">
                  {BRAND_CONFIG.aiName} — Website Draft Ready
                </span>
              </div>
              <button
                type="button"
                onClick={() => setGeneratedSite(null)}
                aria-label="Close draft"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 bg-[#F7F7F5]">
              <div className="rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
                <div className="bg-[#023324] text-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/70 mb-5 sm:mb-6">
                    <span className="font-bold text-white">{BRAND_CONFIG.name}</span>
                    <div className="flex gap-4">
                      <span>Home</span>
                      <span>Services</span>
                      <span>Contact</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight mb-2">
                    {generatedSite.title}
                  </h3>
                  <p className="text-sm text-white/80 max-w-md mb-4">
                    {generatedSite.subtitle}
                  </p>
                  <span className="inline-block bg-[#FFC700] text-[#141414] font-bold text-xs px-4 py-2 rounded-md">
                    {generatedSite.cta}
                  </span>
                </div>
                <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 bg-white text-xs text-neutral-600">
                  <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                    <Check className="w-4 h-4 text-[#00A859] mb-1" />
                    <div className="font-semibold text-[#141414]">Mobile-Ready</div>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                    <Check className="w-4 h-4 text-[#00A859] mb-1" />
                    <div className="font-semibold text-[#141414]">SEO-Optimized</div>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                    <Check className="w-4 h-4 text-[#00A859] mb-1" />
                    <div className="font-semibold text-[#141414]">NVMe Cloud Hosting</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-neutral-200 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setGeneratedSite(null)}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                Edit Prompt
              </button>
              <button
                type="button"
                onClick={() => setGeneratedSite(null)}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-xs font-bold text-[#141414] cursor-pointer"
              >
                Publish on {BRAND_CONFIG.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
