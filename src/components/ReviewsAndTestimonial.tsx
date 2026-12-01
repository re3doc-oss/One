import React, { useState } from 'react';
import { ShieldCheck, Zap, Clock, Server } from 'lucide-react';
import { CUSTOMER_REVIEWS, BRAND_CONFIG } from '../data/homepageData';
import { VerifiedRatingStars } from './HeroSection';

interface ReviewsAndTestimonialProps {
  onStartTrial: () => void;
  onSeeFeatures: () => void;
}

type ReviewFilter = 'all' | 'hosting' | 'ai' | 'wordpress' | 'vps';

const RATING_BREAKDOWN = [
  { stars: '5 ★', percent: 88 },
  { stars: '4 ★', percent: 9 },
  { stars: '3 ★', percent: 3 },
];

export const ReviewsAndTestimonial: React.FC<ReviewsAndTestimonialProps> = ({
  onStartTrial,
  onSeeFeatures,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredReviews =
    filter === 'all'
      ? CUSTOMER_REVIEWS.slice(0, 8)
      : CUSTOMER_REVIEWS.filter((r) => r.category === filter);

  return (
    <section
      id="reviews"
      className="w-full bg-[#F7F8F7] border-y border-neutral-200/80 py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Part 1: Redesigned Verified Client Feedback Header + TrustScore Card */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 mb-8 sm:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left 7 Cols: Editorial Headline & Interactive Category Tabs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#023324]">
              <span>Verified Client Feedback</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600 font-semibold">
                Audited Customers Since 2015
              </span>
            </div>

            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
              Delighting Founders, Stores, And Agencies Worldwide
            </h2>

            <p className="text-[14.5px] sm:text-[15.5px] text-neutral-600 max-w-xl leading-relaxed">
              Verified feedback from business owners running live domains, Xeon AI sites,
              Managed WordPress, and dedicated VPS nodes on {BRAND_CONFIG.name}.
            </p>

            {/* Interactive Filter Tabs (Horizontally Scrollable on Narrow Mobile) */}
            <div className="pt-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'all' as const, label: 'All Reviews' },
                { id: 'hosting' as const, label: 'Cloud Hosting' },
                { id: 'ai' as const, label: 'Xeon AI' },
                { id: 'wordpress' as const, label: 'WordPress' },
                { id: 'vps' as const, label: 'Cloud VPS' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#023324] text-white shadow-xs'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:text-[#141414]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Redesigned TrustScore Breakdown Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-100">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-[36px] sm:text-[40px] leading-none text-[#141414] tabular-nums">
                      4.8
                    </span>
                    <span className="text-[15px] font-semibold text-neutral-400 tabular-nums">
                      / 5.0
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    <VerifiedRatingStars size="md" />
                    <span className="text-[12.5px] font-bold text-[#00A859]">
                      Excellent
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[18px] font-extrabold text-[#141414] tabular-nums">
                    18,400+
                  </div>
                  <div className="text-[12px] text-neutral-500">
                    Verified customer reviews
                  </div>
                </div>
              </div>

              {/* Clean Rating Percentage Distribution Bars */}
              <div className="pt-4 space-y-2.5">
                {RATING_BREAKDOWN.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3 text-[12px]">
                    <span className="w-8 font-bold text-neutral-700 shrink-0 tabular-nums">
                      {item.stars}
                    </span>
                    <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00B67A] rounded-full"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right font-semibold text-neutral-500 tabular-nums shrink-0">
                      {item.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Verified Review Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 lg:gap-5">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-neutral-200/80 rounded-xl p-4 lg:p-5 flex flex-col justify-between sm:min-h-[175px] shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <VerifiedRatingStars size="sm" />
                  <span className="text-[11px] text-neutral-400 tabular-nums">
                    {review.date}
                  </span>
                </div>
                <p className="text-[12.5px] lg:text-[13.5px] leading-[1.55] text-[#1F2937] mb-3.5">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="pt-2.5 border-t border-neutral-100 text-[12px]">
                <span className="font-semibold text-[#141414]">
                  {review.author}
                </span>
                <span className="mx-1 text-neutral-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-neutral-500">{review.plan}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2: Layered Dark Emerald Case Study + Quote Testimonial */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 mt-12 sm:mt-16 lg:mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-8 sm:mb-10">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
              Trusted By Thousands Of Growing Businesses
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pl-10 space-y-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#4B5563] max-w-xl">
              Companies worldwide rely on {BRAND_CONFIG.name} infrastructure for
              reliable hosting, AI site building, and dedicated VPS performance.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onStartTrial}
                className="min-h-[44px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-5 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Start Free Trial
              </button>
              <button
                type="button"
                onClick={onSeeFeatures}
                className="min-h-[44px] bg-white hover:bg-neutral-50 text-[#141414] font-semibold text-[14px] px-5 py-2.5 rounded-lg border border-neutral-300 transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Explore Hosting Plans
              </button>
            </div>
          </div>
        </div>

        {/* Layered Emerald Infrastructure Impact Panel + Floating Quote Card */}
        <div
          className="rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#023324]"
          style={{
            background: 'linear-gradient(135deg, #023525 0%, #012117 100%)',
          }}
        >
          {/* Left Client Case Study Metrics Panel */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between text-white border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wider text-[#FFC700] mb-3.5">
                <ShieldCheck className="w-4 h-4" />
                Verified Customer Case Study
              </div>
              <div className="font-display font-bold text-[22px] sm:text-[24px] leading-snug mb-1.5">
                Northstar Accounting Group
              </div>
              <p className="text-[13.5px] text-white/75 leading-relaxed">
                Multi-office advisory portal &amp; business email migrated with zero downtime.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 my-6 sm:my-7">
              <div className="bg-white/6 border border-white/12 rounded-xl p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-[11.5px] text-white/70 mb-1">
                  <Zap className="w-3.5 h-3.5 text-[#FFC700]" />
                  <span>Page Load Speed</span>
                </div>
                <div className="font-display font-extrabold text-[24px] sm:text-[26px] text-[#FFC700] tabular-nums">
                  0.4s
                </div>
              </div>
              <div className="bg-white/6 border border-white/12 rounded-xl p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-[11.5px] text-white/70 mb-1">
                  <Server className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Observed Uptime</span>
                </div>
                <div className="font-display font-extrabold text-[24px] sm:text-[26px] text-[#4ADE80] tabular-nums">
                  99.98%
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[12px] text-white/75 pt-3.5 border-t border-white/10">
              <Clock className="w-4 h-4 text-[#FFC700] shrink-0" />
              <span>London UK &amp; US East NVMe Cluster · Client since 2021</span>
            </div>
          </div>

          {/* Right Elevated White Quote Card */}
          <div className="lg:col-span-7 p-5 sm:p-10 flex items-center">
            <div className="bg-white rounded-xl p-6 sm:p-10 shadow-2xl w-full flex flex-col justify-between sm:min-h-[280px]">
              <blockquote className="font-display font-medium text-[19px] sm:text-[24px] leading-[1.35] tracking-[-0.015em] text-[#141414]">
                &ldquo;For a small firm without an in-house IT team, moving to{' '}
                {BRAND_CONFIG.name} meant we got fast hosting, clean email, and
                a modern site without worrying about technical upkeep.&rdquo;
              </blockquote>

              <div className="flex items-center justify-between flex-wrap gap-3 mt-7 sm:mt-8 pt-5 border-t border-neutral-100">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#023324] flex items-center justify-center text-[12.5px] font-bold text-[#FFC700] shrink-0">
                    DC
                  </div>
                  <div className="text-[13px] sm:text-[13.5px] text-neutral-600">
                    <span className="font-semibold text-[#141414]">
                      Daniel Carter
                    </span>
                    <span className="mx-1.5 text-neutral-300" aria-hidden="true">
                      ·
                    </span>
                    <span>Managing Partner, Northstar Accounting Group</span>
                    <span className="mx-1.5 text-neutral-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-semibold text-[#023324]">
                      Verified Customer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
