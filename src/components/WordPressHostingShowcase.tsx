import React, { useState } from 'react';
import {
  Check,
  Zap,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Layers,
  Database,
} from 'lucide-react';
import { PageId } from '../types/navigation';

interface WordPressHostingShowcaseProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon'
  ) => void;
}

const WP_STAGE_TABS = [
  {
    id: 'speed',
    label: 'Speed & Caching',
    metricLabel: 'Core Web Vitals · LCP',
    metricValue: '0.42s',
    subMetric: 'Up to 2.5x Faster Page Loads',
    rows: [
      { name: 'Nginx FastCGI Edge Cache', status: 'Active' },
      { name: 'Redis Object Caching', status: 'Enabled' },
      { name: 'PHP 8.3 OPcache + Brotli', status: 'Synced' },
      { name: 'Cloudflare CDN Routing', status: 'Global' },
    ],
  },
  {
    id: 'staging',
    label: '1-Click Staging',
    metricLabel: 'Safe Sandbox Cloning',
    metricValue: '1 Click',
    subMetric: 'Test Themes & Plugins Zero-Risk',
    rows: [
      { name: 'Staging URL Clone', status: 'staging.brand.com' },
      { name: 'WP-CLI & Git Push', status: 'Ready' },
      { name: 'Database Snapshot Diff', status: 'Verified' },
      { name: 'Push Live to Production', status: 'Zero Downtime' },
    ],
  },
  {
    id: 'security',
    label: 'Migration & Shield',
    metricLabel: 'Free Expert Transfer',
    metricValue: '$0.00',
    subMetric: 'Daily Backups + Auto Core Patching',
    rows: [
      { name: 'Automated WP Migrator', status: 'Included Free' },
      { name: 'Daily Off-Site Snapshots', status: '30-Day History' },
      { name: 'Real-Time WAF & Malware Scan', status: 'Protected' },
      { name: 'Wildcard SSL Certificate', status: 'Auto-Renew' },
    ],
  },
] as const;

export const WordPressHostingShowcase: React.FC<WordPressHostingShowcaseProps> = ({
  onNavigate,
  onAddToCart,
}) => {
  const [activeTabId, setActiveTabId] = useState<'speed' | 'staging' | 'security'>('speed');
  const activeTab =
    WP_STAGE_TABS.find((t) => t.id === activeTabId) ?? WP_STAGE_TABS[0];

  return (
    <section
      id="wordpress-showcase"
      className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-t border-b border-neutral-200/80"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
        {/* Left 6 Columns: Editorial Pitch & Proof Points */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-[13px] font-bold text-[#023324] mb-2">
              Managed WordPress Hosting
            </p>
            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
              WordPress Hosting Built For Effortless Speed And Growth
            </h2>
            <p className="text-[15px] sm:text-[16px] text-neutral-600 mt-4 leading-relaxed max-w-xl">
              Launch WooCommerce stores, agency portfolios, and high-traffic blogs on pre-configured NVMe clusters with automated updates, daily backups, and free white-glove migration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13.5px]">
            {[
              { icon: Zap, text: 'Up to 2.5x faster loads with Redis + Nginx' },
              { icon: RefreshCw, text: 'Free zero-downtime WordPress migration' },
              { icon: Layers, text: '1-click staging sandbox & cloning' },
              { icon: ShieldCheck, text: 'Auto core updates, WAF & daily restore' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="bg-white border border-neutral-200/90 rounded-xl p-3.5 flex items-start gap-2.5"
                >
                  <Icon className="w-4 h-4 text-[#023324] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#1F2937] leading-snug">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('wordpress')}
              className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14px] px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Explore WordPress Plans
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onAddToCart('WP Growth Managed Plan', '$4.99/mo', 'hosting')}
              className="min-h-[46px] bg-white hover:bg-neutral-50 border border-neutral-300 text-[#141414] font-bold text-[13.5px] px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              Add WP Growth ($4.99/mo)
            </button>
          </div>
        </div>

        {/* Right 6 Columns: Interactive WordPress Stack Control Showcase */}
        <div className="lg:col-span-6">
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-lg space-y-5">
            {/* Switchable Showcase Tabs */}
            <div className="flex items-center gap-1 p-1 bg-[#F4F5F4] rounded-xl overflow-x-auto no-scrollbar">
              {WP_STAGE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-[12.5px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTabId === tab.id
                      ? 'bg-[#023324] text-white shadow-2xs'
                      : 'text-neutral-600 hover:text-[#141414]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Highlight Metric Banner */}
            <div className="bg-[#023324] text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11.5px] font-semibold text-[#FFC700] uppercase tracking-wider">
                  {activeTab.metricLabel}
                </div>
                <div className="text-[14px] text-white/85 mt-1">
                  {activeTab.subMetric}
                </div>
              </div>
              <div className="font-display font-black text-[34px] text-[#4ADE80] leading-none tabular-nums">
                {activeTab.metricValue}
              </div>
            </div>

            {/* Live Stack Diagnostics */}
            <div className="divide-y divide-neutral-100 border border-neutral-200 rounded-xl overflow-hidden">
              {activeTab.rows.map((row) => (
                <div
                  key={row.name}
                  className="px-4 py-3 bg-[#FAFBFB] flex items-center justify-between gap-3 text-[13px]"
                >
                  <span className="inline-flex items-center gap-2 font-semibold text-[#141414]">
                    <Database className="w-3.5 h-3.5 text-[#023324]" />
                    {row.name}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#00A859] text-[12px]">
                    <Check className="w-3.5 h-3.5" />
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
