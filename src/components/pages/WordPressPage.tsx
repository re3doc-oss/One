import React from 'react';
import {
  Check,
  Zap,
  RefreshCw,
  ShieldCheck,
  Layers,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';

interface WordPressPageProps {
  onAddToCart: (label: string, price: string, category?: 'hosting' | 'domain' | 'vps' | 'addon') => void;
  onOpenMigration: () => void;
}

const WP_PLANS = [
  {
    name: 'WP Starter',
    price: '$3.49',
    renewal: 'Renews at $8.99/mo',
    desc: 'Managed WordPress essentials for blogs, creators, and company sites.',
    specs: [
      '1 Managed WordPress Site',
      '50 GB NVMe SSD Storage',
      'PHP 8.3 + Nginx FastCGI Cache',
      'Automated Core & Security Updates',
      'Free SSL & Weekly Backups',
    ],
  },
  {
    name: 'WP Growth',
    price: '$6.99',
    renewal: 'Renews at $14.99/mo',
    featured: true,
    badge: 'RECOMMENDED',
    desc: 'Built for agencies, high-traffic publishers, and fast-growing brands.',
    specs: [
      'Up to 25 WordPress Sites',
      '150 GB NVMe SSD Storage',
      'Redis Object Caching + CDN',
      '1-Click Staging Environments',
      'Daily Backups + Free .com Domain',
    ],
  },
  {
    name: 'WooCommerce Scale',
    price: '$14.99',
    renewal: 'Renews at $24.99/mo',
    desc: 'Dedicated PHP workers and isolated memory for online stores.',
    specs: [
      'Unlimited Stores & Sites',
      '300 GB NVMe RAID-10 Storage',
      'Dedicated PHP Workers + Redis',
      'Zero-Throttle Checkout Caching',
      'Real-Time Malware & DDoS Shield',
    ],
  },
];

export const WordPressPage: React.FC<WordPressPageProps> = ({
  onAddToCart,
  onOpenMigration,
}) => {
  return (
    <div className="w-full bg-white">
      {/* Managed WordPress Editorial Split Hero */}
      <section className="w-full bg-white border-b border-neutral-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>Managed WordPress &amp; WooCommerce</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">PHP 8.3 + Redis</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">1-Click Staging</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-5 text-balance">
              WordPress Engineered For 0.4s Loads &amp; Zero Maintenance
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] leading-relaxed mb-7 sm:mb-8 max-w-2xl">
              Skip sluggish shared servers. HostXeon pairs Nginx + Redis caching,
              PHP 8.3 workers, 1-click staging, and automated core patching so
              your WordPress or WooCommerce site stays fast and protected.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenMigration}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Free WordPress Migration
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('wp-plans')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="min-h-[46px] bg-white hover:bg-neutral-50 border border-neutral-300 text-[#141414] font-semibold text-[14px] px-6 py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer text-center"
              >
                Explore WP Plans
              </button>
            </div>
          </div>

          {/* Dark Slate Stack Performance Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#111927] text-white border border-neutral-800 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                <span className="font-display font-bold text-[16px] text-white">
                  HostXeon WP Performance Stack
                </span>
                <span className="text-[12px] font-bold text-[#4ADE80]">
                  PHP 8.3 + WP-CLI
                </span>
              </div>
              {[
                { label: 'Largest Contentful Paint (LCP)', val: '0.4s avg' },
                { label: 'Object & Page Caching', val: 'Redis + Nginx' },
                { label: 'Core & Plugin Patching', val: 'Automated' },
                { label: 'Staging Clones', val: '1-Click Sync' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-[13px]"
                >
                  <span className="text-white/80 min-w-0">{stat.label}</span>
                  <span className="font-bold text-[#FFC700] tabular-nums shrink-0">
                    {stat.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WordPress Plan Tiers */}
      <section id="wp-plans" className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414]">
              Managed WordPress Hosting Plans
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-neutral-600 mt-2">
              Every plan includes 1-click WordPress installation, free SSL, and
              WP-CLI access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5 items-stretch">
            {WP_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-4 sm:p-5 lg:p-6 flex flex-col justify-between transition-all ${
                  plan.featured
                    ? 'bg-[#023324] text-white border border-emerald-400/35 ring-1 ring-emerald-500/25 shadow-xs'
                    : 'bg-white text-[#141414] border border-neutral-200/90 shadow-2xs hover:border-[#023324]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display font-bold text-[18px] sm:text-[19px] lg:text-[20px]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="bg-[#FFC700] text-[#141414] text-[9.5px] font-extrabold px-2 py-0.5 rounded uppercase whitespace-nowrap">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[12px] sm:text-[12.5px] leading-snug mb-4 min-h-[32px] ${
                      plan.featured ? 'text-white/80' : 'text-neutral-500'
                    }`}
                  >
                    {plan.desc}
                  </p>
                  <div className="mb-4 pb-4 border-b border-current/10">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-extrabold text-[28px] sm:text-[30px] lg:text-[32px] leading-none tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`text-[12.5px] ${
                          plan.featured ? 'text-white/75' : 'text-neutral-500'
                        }`}
                      >
                        / mo
                      </span>
                    </div>
                    <div
                      className={`text-[11px] mt-1 truncate ${
                        plan.featured ? 'text-white/65' : 'text-neutral-400'
                      }`}
                    >
                      {plan.renewal}
                    </div>
                  </div>
                  <ul className="space-y-2 mb-5">
                    {plan.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-[12.5px] leading-snug">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#FFC700]' : 'text-[#00A859]'
                          }`}
                          strokeWidth={2.5}
                        />
                        <span className={plan.featured ? 'text-white/90' : 'text-neutral-700'}>
                          {spec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(plan.name, `${plan.price}/mo`, 'hosting')}
                  className={`w-full min-h-[40px] sm:min-h-[42px] py-2.5 px-3.5 rounded-lg text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                      : 'bg-[#023324] hover:bg-[#044733] text-white'
                  }`}
                >
                  Choose {plan.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core WordPress Advantages */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 lg:gap-5">
          {[
            {
              icon: Zap,
              title: 'Edge & Redis Caching',
              desc: 'Dynamic database queries cached in memory for instant WooCommerce browsing.',
            },
            {
              icon: Layers,
              title: '1-Click Staging',
              desc: 'Test theme redesigns or plugin updates safely before pushing live.',
            },
            {
              icon: RefreshCw,
              title: 'Smart Auto-Updates',
              desc: 'Automated WordPress core updates paired with pre-update backup snapshots.',
            },
            {
              icon: ShoppingBag,
              title: 'WooCommerce Ready',
              desc: 'Cart fragments and checkout paths stay snappy during high-volume sales.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-[#F7F8F7] border border-neutral-200/80 rounded-xl p-4 lg:p-6"
              >
                <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-[14.5px] lg:text-[15px] text-[#141414] mb-1">
                  {card.title}
                </h3>
                <p className="text-[12px] lg:text-[12.5px] text-neutral-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
