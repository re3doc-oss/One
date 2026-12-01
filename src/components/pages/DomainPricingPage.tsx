import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  ArrowRight,
  Check,
  RefreshCw,
  Tag,
  Globe,
  Sparkles,
  Plus,
  Minus,
  Zap,
  Lock,
  ArrowUpDown,
} from 'lucide-react';
import { PageId } from '../../types/navigation';
import {
  TLD_CATALOG,
  TldCategory,
  TldPricingEntry,
  tldToSlug,
} from '../../data/domainsData';
import { QuickDomainRegisterModal } from '../QuickDomainRegisterModal';

interface DomainPricingPageProps {
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon',
    meta?: { renewalNumeric?: number; actionType?: 'register' | 'transfer' }
  ) => void;
  onNavigate: (page: PageId, extra?: string) => void;
}

const CATEGORIES: ('All' | TldCategory)[] = [
  'All',
  'Popular',
  'Tech & Dev',
  'Business',
  'Creative',
  'Country',
];

type SortMode = 'featured' | 'price-asc' | 'alpha';

function numericPrice(p: string): number {
  const n = parseFloat(p.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 999;
}

const REGISTRAR_COMPARISON = [
  {
    feature: 'Lifetime WHOIS Privacy Protection',
    hostxeon: '$0.00 / yr Forever',
    legacy: '$11.99 – $16.99 / yr',
  },
  {
    feature: 'Global Anycast DNS + DNSSEC',
    hostxeon: 'Included Free',
    legacy: 'Often Paid Add-On',
  },
  {
    feature: 'Email & URL Forwarding Rules',
    hostxeon: 'Unlimited Free',
    legacy: '$4.99 / yr or Limited',
  },
  {
    feature: 'Registrar Lock & 2FA Account Guard',
    hostxeon: 'Included Free',
    legacy: 'Standard Lock Only',
  },
  {
    feature: 'Outbound Transfer Lockups / Fees',
    hostxeon: '$0.00 · Instant EPP Code',
    legacy: 'Multi-Step Support Calls',
  },
];

const PRICING_FAQS = [
  {
    q: 'Why Are First-Year Promotional Rates Lower Than Renewal Rates?',
    a: 'ICANN-accredited and country registries run introductory campaigns for new domain registrations so startups and creators can launch affordably. After year one, standard renewal pricing applies—always listed upfront right beside every TLD.',
  },
  {
    q: 'Is WHOIS Privacy Protection Really Free For Every Renewal Year?',
    a: 'Yes. HostXeon includes lifetime Domain Privacy Guard at $0.00/year on all eligible TLDs—both at initial registration and on every renewal or transfer.',
  },
  {
    q: 'Can I Lock In Current Rates With Multi-Year Registration?',
    a: 'Yes. You can register domains for 1 to 5 years—year 1 applies the promo rate and years 2+ bill at our transparent standard renewal pricing.',
  },
  {
    q: 'Are There Any Hidden Transfer Or Exit Fees?',
    a: 'Never. Inbound transfers include +1 full year of domain registration added onto your current expiration date, and you can generate your EPP transfer code anytime with zero fees.',
  },
];

export const DomainPricingPage: React.FC<DomainPricingPageProps> = ({
  onAddToCart,
  onNavigate,
}) => {
  const [tldFilter, setTldFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | TldCategory>('All');
  const [promosOnly, setPromosOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [showAllRows, setShowAllRows] = useState(false);
  const [quickDomain, setQuickDomain] = useState('');
  const [modalEntry, setModalEntry] = useState<TldPricingEntry | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const filteredRows = TLD_CATALOG.filter((item) => {
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    if (promosOnly && !item.promo) return false;
    if (tldFilter.trim()) {
      const q = tldFilter.trim().toLowerCase();
      return (
        item.tld.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const sortedRows = [...filteredRows].sort((a, b) => {
    if (sortMode === 'price-asc') {
      return numericPrice(a.firstYear) - numericPrice(b.firstYear);
    }
    if (sortMode === 'alpha') {
      return a.tld.localeCompare(b.tld);
    }
    return 0;
  });

  const isFiltered =
    activeCategory !== 'All' || promosOnly || tldFilter.trim().length > 0;
  const visibleRows =
    showAllRows || isFiltered ? sortedRows : sortedRows.slice(0, 24);

  const featuredPromos = TLD_CATALOG.filter((t) =>
    ['.com', '.io', '.ai', '.co'].includes(t.tld)
  );

  const underFiveDeals = TLD_CATALOG.filter(
    (t) => numericPrice(t.firstYear) <= 5.0
  ).slice(0, 8);

  const countrySpotlight = TLD_CATALOG.filter(
    (t) => t.category === 'Country'
  ).slice(0, 12);

  const openRegisterModal = (entry: TldPricingEntry) => {
    setModalEntry(entry);
  };

  return (
    <div className="w-full bg-white">
      {/* Namecheap-Style Domain Pricing Hero */}
      <section
        className="w-full py-12 sm:py-16 border-b border-neutral-200"
        style={{
          background: 'linear-gradient(180deg, #F0F6F3 0%, #FFFFFF 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>Transparent Domain Pricing</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">{TLD_CATALOG.length} Extensions Worldwide</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Free WHOIS Privacy Forever</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-4 text-balance">
              Domain Name Registration &amp; Renewal Pricing
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] leading-relaxed mb-7">
              Compare first-year promotional pricing, renewal rates, and inbound transfer fees across {TLD_CATALOG.length} global, tech, creative, and country TLDs.
            </p>

            {/* Quick Domain Search Jump Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickDomain.trim()) {
                  onNavigate('domains', quickDomain.trim());
                } else {
                  onNavigate('domains');
                }
              }}
              className="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 bg-white rounded-2xl p-2 border-2 border-[#023324] shadow-md mb-6"
            >
              <div className="flex items-center flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#023324] shrink-0 ml-3 mr-2.5" />
                <input
                  type="text"
                  value={quickDomain}
                  onChange={(e) => setQuickDomain(e.target.value)}
                  placeholder="Enter a domain name to check live availability (e.g. studio.io)"
                  className="flex-1 bg-transparent text-[16px] sm:text-[14.5px] text-[#141414] placeholder:text-neutral-400 focus:outline-none py-2 min-w-0 pr-2"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full sm:w-auto bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13.5px] px-5 py-2.5 rounded-xl cursor-pointer shrink-0 transition-colors whitespace-nowrap"
              >
                Check Availability
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('domains')}
                className="min-h-[42px] bg-[#023324] hover:bg-[#044733] text-white font-bold text-[13.5px] px-5 py-2 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4 text-[#FFC700]" />
                Full Domain Search
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domain-transfer')}
                className="min-h-[42px] bg-white hover:bg-neutral-50 border border-neutral-300 text-[#141414] font-semibold text-[13.5px] px-5 py-2 rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-[#023324]" />
                Transfer Existing Domain
              </button>
            </div>
          </div>

          {/* 4 Featured Promo Cards (Namecheap Highlight Row) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {featuredPromos.map((item) => (
              <div
                key={item.tld}
                className="bg-white border border-neutral-200 rounded-2xl p-4 lg:p-5 shadow-xs flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-2.5 lg:mb-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('tld-landing', tldToSlug(item.tld))}
                      className="font-display font-extrabold text-[20px] lg:text-[26px] text-[#023324] hover:underline leading-none cursor-pointer truncate"
                    >
                      {item.tld}
                    </button>
                    {item.saveBadge && (
                      <span className="bg-[#E8F5EE] text-[#023324] text-[10px] lg:text-[11px] font-extrabold px-2 py-0.5 lg:px-2.5 lg:py-1 rounded shrink-0">
                        {item.saveBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] lg:text-[12.5px] text-neutral-500 mb-2.5 lg:mb-3 truncate">
                    {item.tag}
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-display font-extrabold text-[23px] lg:text-[30px] text-[#141414] tabular-nums leading-none">
                      {item.firstYear}
                    </span>
                    <span className="text-[11.5px] lg:text-[12.5px] text-neutral-500">/ 1st yr</span>
                    <span className="text-[11px] lg:text-[12px] text-neutral-400 line-through tabular-nums ml-auto">
                      {item.retail}
                    </span>
                  </div>
                  <div className="mt-2.5 pt-2.5 border-t border-neutral-100 flex items-center justify-between gap-1 text-[11px] lg:text-[12px] text-neutral-500">
                    <span className="truncate">Renew: {item.renewal}</span>
                    <span className="text-[#00A859] font-bold shrink-0">Free Privacy</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openRegisterModal(item)}
                  className="mt-3.5 lg:mt-4 min-h-[38px] lg:min-h-[42px] w-full rounded-xl text-[12px] lg:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer bg-[#F7F8F7] hover:bg-[#FFC700] border border-neutral-200 text-[#141414] px-2"
                >
                  Register {item.tld}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Under-$5 Flash Deals Spotlight */}
      <section className="w-full bg-white py-12 sm:py-16 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-[#023324] mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00A859]" />
                Under $5.00 Flash Deals
              </div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Launch Your Side Project Or Brand For Less Than $5
              </h2>
            </div>
            <span className="text-[13px] font-semibold text-neutral-500">
              Includes Free WHOIS Privacy &amp; Anycast DNS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {underFiveDeals.map((deal) => (
              <div
                key={deal.tld}
                className="bg-[#F7F8F7] hover:bg-white border border-neutral-200 hover:border-[#023324]/40 rounded-xl p-3.5 lg:p-5 flex items-center md:flex-col md:items-stretch lg:flex-row lg:items-center justify-between gap-3 transition-all min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onNavigate('tld-landing', tldToSlug(deal.tld))}
                      className="font-display font-extrabold text-[19px] lg:text-[21px] text-[#023324] hover:underline cursor-pointer"
                    >
                      {deal.tld}
                    </button>
                    {deal.saveBadge && (
                      <span className="bg-[#E8F5EE] text-[#023324] text-[10px] font-extrabold px-1.5 py-0.5 rounded">
                        {deal.saveBadge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display font-extrabold text-[19px] lg:text-[20px] text-[#141414] tabular-nums">
                      {deal.firstYear}
                    </span>
                    <span className="text-[11px] lg:text-[11.5px] text-neutral-400 line-through tabular-nums">
                      {deal.retail}
                    </span>
                  </div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">
                    Renew {deal.renewal}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openRegisterModal(deal)}
                  className="min-h-[36px] lg:min-h-[40px] md:w-full lg:w-auto px-3.5 py-1.5 lg:py-2 rounded-lg text-[12px] lg:text-[12.5px] font-bold cursor-pointer shrink-0 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]"
                >
                  Claim
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Namecheap-Style 114-TLD Price Comparison Matrix */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Complete {TLD_CATALOG.length}-TLD Registration, Renewal &amp; Transfer Directory
              </h2>
              <p className="text-[14px] text-neutral-600 mt-1">
                Showing {visibleRows.length} of {sortedRows.length} matching extensions · Click any TLD for its full guide &amp; promo page.
              </p>
            </div>
          </div>

          {/* Filter Controls Bar */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-2xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? TLD_CATALOG.length
                    : TLD_CATALOG.filter((t) => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#023324] text-white'
                        : 'bg-[#F7F8F7] text-neutral-700 hover:bg-neutral-200/70'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-auto sm:min-w-[210px]">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tldFilter}
                  onChange={(e) => setTldFilter(e.target.value)}
                  placeholder="Filter extension (e.g. .pk, .com, .ai)"
                  className="w-full min-h-[40px] pl-9 pr-3 py-1.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[13.5px] focus:outline-none focus:border-[#023324]"
                />
              </div>

              <div className="relative">
                <ArrowUpDown className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  aria-label="Sort domain pricing"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="w-full min-h-[40px] pl-8 pr-4 py-1.5 rounded-xl border border-neutral-300 bg-white text-[13px] font-semibold text-[#141414] focus:outline-none focus:border-[#023324] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Sort: Lowest 1st-Yr Price</option>
                  <option value="alpha">Sort: Extension A–Z</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setPromosOnly(!promosOnly)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl border text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  promosOnly
                    ? 'bg-[#FFC700] border-[#FFC700] text-[#141414]'
                    : 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                Promo Deals Only
              </button>
            </div>
          </div>

          {/* Mobile Card List (< md) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:hidden">
            {visibleRows.map((row) => (
              <div
                key={row.tld}
                className="bg-white border border-neutral-200 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('tld-landing', tldToSlug(row.tld))}
                      className="font-display font-extrabold text-[22px] text-[#023324] hover:underline cursor-pointer"
                    >
                      {row.tld}
                    </button>
                    <span className="ml-2 text-[11.5px] font-semibold text-neutral-500">
                      {row.tag}
                    </span>
                  </div>
                  {row.saveBadge && (
                    <span className="bg-[#E8F5EE] text-[#023324] text-[10.5px] font-bold px-2 py-0.5 rounded">
                      {row.saveBadge}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 text-[12px] bg-[#F7F8F7] rounded-lg p-2.5">
                  <div>
                    <div className="text-neutral-500">Register</div>
                    <div className="font-extrabold text-[#141414] tabular-nums">
                      {row.firstYear}
                    </div>
                  </div>
                  <div>
                    <div className="text-neutral-500">Renew</div>
                    <div className="font-bold text-[#141414] tabular-nums">
                      {row.renewal.replace('/yr', '')}
                    </div>
                  </div>
                  <div>
                    <div className="text-neutral-500">Transfer</div>
                    <div className="font-bold text-[#141414] tabular-nums">
                      {row.transfer}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-bold text-[#00A859] inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Free Privacy
                  </span>
                  <button
                    type="button"
                    onClick={() => openRegisterModal(row)}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]"
                  >
                    Register {row.tld}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Comparison Table (>= md) */}
          <div className="hidden md:block bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
              <thead>
                <tr className="bg-[#023324] text-white text-[13px] font-bold">
                  <th className="py-4 px-6">Domain Extension</th>
                  <th className="py-4 px-5">Category</th>
                  <th className="py-4 px-5">Register (1st Yr)</th>
                  <th className="py-4 px-5">Renew</th>
                  <th className="py-4 px-5">Transfer (+1 Yr)</th>
                  <th className="py-4 px-5">WHOIS Privacy</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-[14px]">
                {visibleRows.map((row) => (
                  <tr key={row.tld} className="hover:bg-[#FAFBFB] transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onNavigate('tld-landing', tldToSlug(row.tld))}
                          className="font-display font-extrabold text-[18px] text-[#023324] hover:underline cursor-pointer"
                        >
                          {row.tld}
                        </button>
                        {row.saveBadge && (
                          <span className="bg-[#E8F5EE] text-[#023324] text-[10.5px] font-bold px-2 py-0.5 rounded">
                            {row.saveBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-[12px] text-neutral-500">{row.tag}</div>
                    </td>
                    <td className="py-4 px-5 text-[13px] text-neutral-600 font-medium">
                      {row.category}
                    </td>
                    <td className="py-4 px-5">
                      <div className="font-extrabold text-[#141414] tabular-nums">
                        {row.firstYear}
                      </div>
                      <div className="text-[11.5px] text-neutral-400 line-through tabular-nums">
                        {row.retail}
                      </div>
                    </td>
                    <td className="py-4 px-5 font-semibold text-neutral-700 tabular-nums">
                      {row.renewal}
                    </td>
                    <td className="py-4 px-5 font-semibold text-neutral-700 tabular-nums">
                      {row.transfer}/yr
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#00A859]">
                        <ShieldCheck className="w-4 h-4" />
                        FREE Forever
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate('tld-landing', tldToSlug(row.tld))}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-[#023324] text-[12px] font-bold text-[#023324] cursor-pointer"
                        >
                          Info
                        </button>
                        <button
                          type="button"
                          onClick={() => openRegisterModal(row)}
                          className="min-h-[38px] px-4 py-1.5 rounded-lg text-[12.5px] font-bold bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] transition-colors cursor-pointer"
                        >
                          Register
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>

          {!isFiltered && sortedRows.length > 24 && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllRows(!showAllRows)}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#023324] hover:bg-[#044733] text-white font-bold text-[13.5px] cursor-pointer transition-colors"
              >
                {showAllRows
                  ? 'Show Top 24 Extensions'
                  : `View All ${sortedRows.length} Extensions`}
              </button>
            </div>
          )}

          {sortedRows.length === 0 && (
            <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center">
              <p className="text-[14.5px] font-semibold text-neutral-600 mb-3">
                No extensions matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTldFilter('');
                  setActiveCategory('All');
                  setPromosOnly(false);
                }}
                className="text-[13.5px] font-bold text-[#023324] underline cursor-pointer"
              >
                Reset Pricing Filters
              </button>
            </div>
          )}

          {/* ICANN & Privacy Transparency Strip */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E8F3EE] text-[#023324] flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[16px] text-[#141414]">
                  ICANN Accreditation &amp; Lifetime WHOIS Protection Included
                </h3>
                <p className="text-[13px] text-neutral-600 mt-0.5">
                  A mandatory $0.18 ICANN fee applies per eligible gTLD registration or renewal year (exempt on country ccTLDs). WHOIS Privacy Protection is $0.00 forever.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('whois')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#023324] hover:bg-[#044733] text-white font-bold text-[13px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              Open WHOIS Lookup
              <ArrowRight className="w-4 h-4 text-[#FFC700]" />
            </button>
          </div>
        </div>
      </section>

      {/* Country & Geo TLDs Spotlight */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Country &amp; Regional Domain Extensions Worldwide
              </h2>
              <p className="text-[14.5px] text-neutral-600 mt-1">
                Boost local search rankings in Pakistan, UK, US, Europe, UAE, Canada, Australia, and beyond.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Country');
                window.scrollTo({ top: 680, behavior: 'smooth' });
              }}
              className="text-[13.5px] font-bold text-[#023324] hover:underline cursor-pointer"
            >
              Filter All 32 Country TLDs →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 lg:gap-3.5">
            {countrySpotlight.map((c) => (
              <button
                key={c.tld}
                type="button"
                onClick={() => onNavigate('tld-landing', tldToSlug(c.tld))}
                className="bg-[#F7F8F7] hover:bg-white border border-neutral-200 hover:border-[#023324]/40 rounded-xl p-3 lg:p-4 text-left transition-all cursor-pointer min-w-0"
              >
                <div className="font-display font-extrabold text-[17px] lg:text-[20px] text-[#023324] truncate">
                  {c.tld}
                </div>
                <div className="text-[11px] lg:text-[11.5px] text-neutral-500 truncate mt-0.5">
                  {c.tag}
                </div>
                <div className="font-bold text-[13.5px] lg:text-[14.5px] text-[#141414] tabular-nums mt-1.5 lg:mt-2">
                  {c.firstYear}/yr
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HostXeon vs Legacy Registrars Comparison */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
              Why Developers &amp; Brands Switch From Legacy Registrars
            </h2>
            <p className="text-[14.5px] text-neutral-600 mt-2">
              Features that big-box registrars lock behind annual upsells come built in with every HostXeon domain.
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <div className="min-w-[540px]">
                <div className="grid grid-cols-12 bg-[#023324] text-white text-[13px] font-bold py-4 px-5 sm:px-6">
                  <div className="col-span-5">Domain Feature</div>
                  <div className="col-span-4 text-left">
                    HostXeon Domains
                  </div>
                  <div className="col-span-3 text-left text-white/75">
                    Other Registrars
                  </div>
                </div>
                <div className="divide-y divide-neutral-200">
                  {REGISTRAR_COMPARISON.map((row) => (
                    <div
                      key={row.feature}
                      className="grid grid-cols-12 items-center py-4 px-5 sm:px-6 text-[13.5px] hover:bg-[#FAFBFB]"
                    >
                      <div className="col-span-5 font-semibold text-[#141414] pr-3">
                        {row.feature}
                      </div>
                      <div className="col-span-4 font-bold text-[#00A859] flex items-center justify-start gap-1.5">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{row.hostxeon}</span>
                      </div>
                      <div className="col-span-3 text-left text-neutral-500">
                        {row.legacy}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#023324] text-[#FFC700] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[16px] text-[#141414]">
                  Instant DNS Propagation Worldwide
                </h3>
                <p className="text-[13px] text-neutral-600 mt-1 leading-relaxed">
                  Anycast nameservers replicate A, CNAME, MX, and TXT records across global edge nodes in seconds—keeping sites and business mail lightning fast.
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#023324] text-[#FFC700] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[16px] text-[#141414]">
                  Multi-Year Price &amp; Lock Protection
                </h3>
                <p className="text-[13px] text-neutral-600 mt-1 leading-relaxed">
                  Protect high-value brand domains with 1-click Registrar Lock, DNSSEC signing, and hardware-key 2FA on every account action.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Pricing & Renewal FAQs */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
              Domain Pricing &amp; Renewal Questions
            </h2>
            <p className="text-[14px] text-neutral-600 mt-1">
              Clear answers on promo rates, ICANN fees, renewals, and privacy.
            </p>
          </div>

          <div className="space-y-3">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-[#F7F8F7] border border-neutral-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-[15px] text-[#141414]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#023324] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-neutral-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[13.5px] text-neutral-600 leading-relaxed border-t border-neutral-200/70 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuickDomainRegisterModal
        entry={modalEntry}
        onClose={() => setModalEntry(null)}
        onConfirmAdd={(domainName, entry) => {
          onAddToCart(domainName, `${entry.firstYear}/yr`, 'domain', {
            renewalNumeric: numericPrice(entry.renewal),
            actionType: 'register',
          });
        }}
      />
    </div>
  );
};
