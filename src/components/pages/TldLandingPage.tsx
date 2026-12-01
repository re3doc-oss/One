import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  Check,
  ShieldCheck,
  Globe,
  Lock,
  ArrowRight,
  Loader2,
  Sparkles,
  Plus,
  Minus,
  RefreshCw,
} from 'lucide-react';
import {
  TLD_CATALOG,
  TldPricingEntry,
  getTldEntry,
  tldToSlug,
  parseDomainQuery,
  isIcannApplicableDomain,
} from '../../data/domainsData';
import { PageId } from '../../types/navigation';
import { checkLiveDomainAvailability } from '../../utils/whoisLookup';

interface TldLandingPageProps {
  tldSlug: string;
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon',
    meta?: { renewalNumeric?: number; actionType?: 'register' | 'transfer' }
  ) => void;
  onNavigate: (page: PageId, extra?: string) => void;
  onInspectWhois: (domain: string) => void;
}

const CATEGORY_COPY: Record<
  string,
  { headlineBenefit: string; audiences: string[] }
> = {
  Popular: {
    headlineBenefit:
      'Maximize global brand recall, organic search authority, and instant visitor confidence.',
    audiences: [
      'Growing Businesses & E-Commerce Stores',
      'Personal Brands & Consultants',
      'Global SaaS & Marketing Campaigns',
    ],
  },
  'Tech & Dev': {
    headlineBenefit:
      'Signal engineering credibility and modern innovation across developer and AI communities.',
    audiences: [
      'SaaS Platforms & AI Startups',
      'Open-Source Tools & API Portals',
      'Developer Portfolios & Cloud Products',
    ],
  },
  Business: {
    headlineBenefit:
      'Build commercial authority with a crisp, memorable web address tailored for commerce and teams.',
    audiences: [
      'B2B Agencies & Consulting Firms',
      'Online Retail & D2C Storefronts',
      'Financial & Corporate Entities',
    ],
  },
  Creative: {
    headlineBenefit:
      'Stand out cleanly with an expressive domain extension made for creators, media, and studios.',
    audiences: [
      'Design Studios & Creative Directors',
      'Content Creators, Blogs & Podcasts',
      'Courses, Galleries & Live Events',
    ],
  },
  Country: {
    headlineBenefit:
      'Rank higher in local regional search results and earn immediate trust with regional customers.',
    audiences: [
      'Local Businesses & Regional Marketplaces',
      'International Brands Localizing Regionally',
      'Service Providers Targeting Country SEO',
    ],
  },
};

interface TldBackupItem {
  domain: string;
  tld: string;
  firstYear: string;
  renewalNum: number;
  status: 'checking' | 'available' | 'taken';
}

export const TldLandingPage: React.FC<TldLandingPageProps> = ({
  tldSlug,
  onAddToCart,
  onNavigate,
  onInspectWhois,
}) => {
  const entry: TldPricingEntry =
    getTldEntry(tldSlug) ?? TLD_CATALOG[0];

  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState<{
    base: string;
    primaryDomain: string;
    primaryEntry: TldPricingEntry;
    primaryStatus: 'checking' | 'available' | 'taken';
    sameTldVariations: TldBackupItem[];
    relatedBackups: TldBackupItem[];
  } | null>(null);
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number>(0);

  const activeRunIdRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);

  const relatedExtensions = TLD_CATALOG.filter(
    (item) => item.category === entry.category && item.tld !== entry.tld
  ).slice(0, 8);

  const renewalNum = parseFloat(entry.renewal.replace(/[^0-9.]/g, '')) || 19.99;
  const icannApplicable = isIcannApplicableDomain(entry.tld);

  const runTldSearch = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) {
        activeRunIdRef.current += 1;
        setSearchResult(null);
        return;
      }

      const runId = ++activeRunIdRef.current;
      const hasExplicitDot = trimmed.replace(/^https?:\/\//i, '').replace(/^www\./i, '').includes('.');
      const parsed = parseDomainQuery(trimmed);

      const targetEntry =
        (hasExplicitDot ? getTldEntry(parsed.requestedTld) : undefined) ?? entry;
      const primaryDomain = hasExplicitDot
        ? `${parsed.base}${parsed.requestedTld}`
        : `${parsed.base}${entry.tld}`;
      const primaryRenewalNum =
        parseFloat((targetEntry.renewal ?? '$19.99').replace(/[^0-9.]/g, '')) || 19.99;

      const sameTldCandidates = [
        `get${parsed.base}${targetEntry.tld}`,
        `${parsed.base}hq${targetEntry.tld}`,
        `try${parsed.base}${targetEntry.tld}`,
        `my${parsed.base}${targetEntry.tld}`,
      ];

      const backupPool: TldPricingEntry[] = [];
      if (hasExplicitDot && `${parsed.base}${entry.tld}` !== primaryDomain) {
        backupPool.push(entry);
      }
      TLD_CATALOG.filter(
        (item) =>
          item.category === entry.category &&
          item.tld !== targetEntry.tld &&
          `${parsed.base}${item.tld}` !== primaryDomain
      )
        .slice(0, 4)
        .forEach((item) => {
          if (!backupPool.some((b) => b.tld === item.tld)) {
            backupPool.push(item);
          }
        });

      const initialSameVars: TldBackupItem[] = sameTldCandidates.map((dom) => ({
        domain: dom,
        tld: targetEntry.tld,
        firstYear: `${targetEntry.firstYear}/yr`,
        renewalNum: primaryRenewalNum,
        status: 'checking',
      }));

      const initialBackups: TldBackupItem[] = backupPool.slice(0, 4).map((b) => ({
        domain: `${parsed.base}${b.tld}`,
        tld: b.tld,
        firstYear: `${b.firstYear}/yr`,
        renewalNum: parseFloat(b.renewal.replace(/[^0-9.]/g, '')) || 19.99,
        status: 'checking',
      }));

      setSearchResult({
        base: parsed.base,
        primaryDomain,
        primaryEntry: targetEntry,
        primaryStatus: 'checking',
        sameTldVariations: initialSameVars,
        relatedBackups: initialBackups,
      });

      // 1. Primary domain check (resolves first)
      checkLiveDomainAvailability(primaryDomain).then((res) => {
        if (activeRunIdRef.current !== runId) return;
        setSearchResult((curr) =>
          curr
            ? {
                ...curr,
                primaryStatus: res === 'available' ? 'available' : 'taken',
              }
            : curr
        );
      });

      // 2. Progressive same-TLD smart variations
      initialSameVars.forEach((v) => {
        checkLiveDomainAvailability(v.domain).then((res) => {
          if (activeRunIdRef.current !== runId) return;
          setSearchResult((curr) =>
            curr
              ? {
                  ...curr,
                  sameTldVariations: curr.sameTldVariations.map((row) =>
                    row.domain === v.domain
                      ? { ...row, status: res === 'available' ? 'available' : 'taken' }
                      : row
                  ),
                }
              : curr
          );
        });
      });

      // 3. Progressive related category backup TLDs
      initialBackups.forEach((b) => {
        checkLiveDomainAvailability(b.domain).then((res) => {
          if (activeRunIdRef.current !== runId) return;
          setSearchResult((curr) =>
            curr
              ? {
                  ...curr,
                  relatedBackups: curr.relatedBackups.map((row) =>
                    row.domain === b.domain
                      ? { ...row, status: res === 'available' ? 'available' : 'taken' }
                      : row
                  ),
                }
              : curr
          );
        });
      });
    },
    [entry]
  );

  useEffect(() => {
    if (debounceTimerRef.current) window.clearTimeout(debounceTimerRef.current);
    activeRunIdRef.current += 1;
    setSearchResult(null);
    setQuery('');
  }, [entry.tld]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) window.clearTimeout(debounceTimerRef.current);
      activeRunIdRef.current += 1;
    };
  }, []);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const alphaLen = val.replace(/[^a-z0-9]/gi, '').length;
    if (alphaLen < 2) {
      if (!val.trim()) {
        activeRunIdRef.current += 1;
        setSearchResult(null);
      }
      return;
    }

    debounceTimerRef.current = window.setTimeout(() => {
      runTldSearch(val);
    }, 1200);
  };

  const categoryCopy = CATEGORY_COPY[entry.category] ?? CATEGORY_COPY.Popular;

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (!query.trim()) return;
    runTldSearch(query);
  };

  const tldFaqs = [
    {
      q: `Why Register A ${entry.tld} Domain With HostXeon?`,
      a: `You get ${entry.tld} at our promotional ${entry.firstYear} first-year rate with Free Lifetime WHOIS Privacy Protection, global Anycast DNS, DNSSEC, and 1-click hosting connection.`,
    },
    {
      q: `How Much Does A ${entry.tld} Domain Cost To Renew?`,
      a: `After the ${entry.firstYear} promotional first year, standard ${entry.tld} renewal is transparently priced at ${entry.renewal} with free WHOIS privacy included on every renewal year.`,
    },
    {
      q: `Can I Transfer An Existing ${entry.tld} Domain To HostXeon?`,
      a: `Yes. Inbound ${entry.tld} transfers cost ${entry.transfer} and add +1 full year onto your existing registration date with zero DNS downtime.`,
    },
    {
      q: `Who Can Register A ${entry.tld} Domain Extension?`,
      a: `${entry.tld} is ideal for ${categoryCopy.audiences.join(', ').toLowerCase()}. Most extensions activate instantaneously upon checkout.`,
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* TLD-Specific Namecheap/GoDaddy-Style SEO Hero */}
      <section
        className="w-full py-12 sm:py-16 border-b border-neutral-200"
        style={{
          background: 'linear-gradient(180deg, #F0F6F3 0%, #FFFFFF 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324]">
                <button
                  type="button"
                  onClick={() => onNavigate('domains')}
                  className="hover:underline cursor-pointer"
                >
                  All Domains
                </button>
                <span aria-hidden="true" className="text-neutral-300">/</span>
                <span>{entry.category}</span>
                <span aria-hidden="true" className="text-neutral-300">/</span>
                <span className="font-extrabold">{entry.tld}</span>
              </div>

              <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] text-balance">
                Register Your <span className="text-[#023324]">{entry.tld}</span> Domain Name
              </h1>

              <p className="text-neutral-600 text-[15px] sm:text-[17px] leading-relaxed max-w-2xl">
                {categoryCopy.headlineBenefit} Claim your {entry.tld} address today for{' '}
                <strong className="text-[#141414]">{entry.firstYear}</strong> with Free Lifetime WHOIS Privacy and Anycast DNS.
              </p>

              {/* TLD Pre-Focused Live Auto-Search Form */}
              <form
                onSubmit={handleCheck}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 bg-white rounded-2xl p-2 shadow-lg border-2 border-[#023324] max-w-2xl"
              >
                <div className="flex items-center flex-1 min-w-0">
                  <Search className="w-5 h-5 text-[#023324] shrink-0 ml-3 mr-2.5" />
                  <input
                    type="text"
                    required
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder={`Enter your desired name (auto-checks ${entry.tld} in 1s)`}
                    className="flex-1 bg-transparent text-[16px] sm:text-[15px] text-[#141414] placeholder:text-neutral-400 focus:outline-none py-2.5 min-w-0 pr-2"
                  />
                  <span className="hidden sm:inline-block font-mono font-extrabold text-[15px] text-[#023324] bg-[#E8F5EE] px-2.5 py-1 rounded-lg mr-2 shrink-0">
                    {entry.tld}
                  </span>
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] w-full sm:w-auto bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14px] px-6 py-3 rounded-xl cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  {searchResult?.primaryStatus === 'checking' && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  {searchResult?.primaryStatus === 'checking'
                    ? 'Checking...'
                    : `Check ${entry.tld}`}
                </button>
              </form>

              {/* Progressive Inline Search Results */}
              {searchResult && (
                <div className="max-w-2xl space-y-3.5">
                  {/* Primary Target Verdict Card */}
                  <div
                    className={`rounded-2xl p-5 border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${
                      searchResult.primaryStatus === 'available'
                        ? 'bg-white border-[#00A859]'
                        : searchResult.primaryStatus === 'checking'
                        ? 'bg-white border-[#023324]/40'
                        : 'bg-neutral-50 border-neutral-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded inline-flex items-center gap-1.5 ${
                          searchResult.primaryStatus === 'available'
                            ? 'bg-[#E8F5EE] text-[#00A859]'
                            : searchResult.primaryStatus === 'checking'
                            ? 'bg-[#F0F6F3] text-[#023324]'
                            : 'bg-neutral-200 text-neutral-700'
                        }`}
                      >
                        {searchResult.primaryStatus === 'checking' && (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        )}
                        {searchResult.primaryStatus === 'checking'
                          ? 'Checking Live Registry...'
                          : searchResult.primaryStatus === 'available'
                          ? 'Live Registry: Available'
                          : 'Live Registry: Already Taken'}
                      </span>
                      <div className="font-display font-extrabold text-[22px] text-[#141414] mt-1 break-all">
                        {searchResult.primaryDomain}
                      </div>
                      <div className="text-[12.5px] text-neutral-500">
                        {searchResult.primaryStatus === 'checking'
                          ? 'Querying authoritative DNS & RDAP servers...'
                          : searchResult.primaryStatus === 'available'
                          ? `${searchResult.primaryEntry.firstYear}/1st yr · Renews at ${searchResult.primaryEntry.renewal} · Free WHOIS Privacy`
                          : 'Registered at an active registrar — inspect WHOIS or transfer it.'}
                      </div>
                    </div>

                    {searchResult.primaryStatus === 'checking' ? (
                      <div className="h-11 w-32 rounded-xl bg-neutral-100 animate-pulse shrink-0" />
                    ) : searchResult.primaryStatus === 'available' ? (
                      <button
                        type="button"
                        disabled={!!addedMap[searchResult.primaryDomain]}
                        onClick={() => {
                          setAddedMap((p) => ({
                            ...p,
                            [searchResult.primaryDomain]: true,
                          }));
                          const pRenewal =
                            parseFloat(
                              searchResult.primaryEntry.renewal.replace(/[^0-9.]/g, '')
                            ) || renewalNum;
                          onAddToCart(
                            searchResult.primaryDomain,
                            `${searchResult.primaryEntry.firstYear}/yr`,
                            'domain',
                            {
                              renewalNumeric: pRenewal,
                              actionType: 'register',
                            }
                          );
                        }}
                        className={`min-h-[44px] px-5 py-2.5 rounded-xl text-[13.5px] font-extrabold cursor-pointer shrink-0 ${
                          addedMap[searchResult.primaryDomain]
                            ? 'bg-[#023324] text-white'
                            : 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                        }`}
                      >
                        {addedMap[searchResult.primaryDomain]
                          ? 'Added to Cart ✓'
                          : `Register ${searchResult.primaryEntry.firstYear}`}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectWhois(searchResult.primaryDomain)}
                          className="min-h-[40px] px-4 py-2 rounded-xl bg-white border border-neutral-300 text-[12.5px] font-bold text-[#141414] hover:bg-neutral-100 cursor-pointer"
                        >
                          Live WHOIS
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('domain-transfer')}
                          className="min-h-[40px] px-4 py-2 rounded-xl bg-[#023324] text-white text-[12.5px] font-bold hover:bg-[#044733] cursor-pointer"
                        >
                          Transfer
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Same-TLD Brand Variations (shown when Taken or Checking) */}
                  {searchResult.primaryStatus === 'taken' &&
                    searchResult.sameTldVariations.some((v) => v.status !== 'taken') && (
                      <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-2.5 shadow-2xs">
                        <div className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-[#023324]">
                          <Sparkles className="w-3.5 h-3.5 text-[#00A859]" />
                          Smart {searchResult.primaryEntry.tld} Brand Alternatives
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {searchResult.sameTldVariations
                            .filter((v) => v.status !== 'taken')
                            .map((v) => {
                              const isAdded = !!addedMap[v.domain];
                              return (
                                <div
                                  key={v.domain}
                                  className="flex items-center justify-between gap-2 bg-[#F7F8F7] border border-neutral-200 rounded-lg px-3 py-2 text-[13px]"
                                >
                                  <span className="font-bold text-[#141414] truncate">
                                    {v.domain}
                                  </span>
                                  {v.status === 'checking' ? (
                                    <Loader2 className="w-3.5 h-3.5 text-[#023324] animate-spin shrink-0" />
                                  ) : (
                                    <button
                                      type="button"
                                      disabled={isAdded}
                                      onClick={() => {
                                        setAddedMap((p) => ({ ...p, [v.domain]: true }));
                                        onAddToCart(v.domain, v.firstYear, 'domain', {
                                          renewalNumeric: v.renewalNum,
                                          actionType: 'register',
                                        });
                                      }}
                                      className={`min-h-[36px] px-3 py-1.5 rounded text-[11.5px] font-bold cursor-pointer shrink-0 ${
                                        isAdded
                                          ? 'bg-[#023324] text-white'
                                          : 'bg-[#FFC700] text-[#141414]'
                                      }`}
                                    >
                                      {isAdded ? 'Added' : v.firstYear}
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}

                  {/* Progressive Related Category Backup Extensions */}
                  {searchResult.relatedBackups.length > 0 && (
                    <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-2.5 shadow-2xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#141414]">
                          Related {entry.category} Extensions for "{searchResult.base}"
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('domains', searchResult.base)}
                          className="text-[12px] font-bold text-[#023324] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          Compare all {TLD_CATALOG.length} extensions
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {searchResult.relatedBackups.map((b) => {
                          const isAdded = !!addedMap[b.domain];
                          return (
                            <div
                              key={b.domain}
                              className="flex items-center justify-between gap-2 bg-[#FAFBFB] border border-neutral-200 rounded-lg px-3 py-2 text-[13px]"
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-[#141414] truncate">
                                  {b.domain}
                                </div>
                                <div className="text-[11px] text-neutral-500">
                                  {b.status === 'checking'
                                    ? 'Checking...'
                                    : b.status === 'available'
                                    ? 'Available'
                                    : 'Taken'}
                                </div>
                              </div>
                              {b.status === 'checking' ? (
                                <Loader2 className="w-3.5 h-3.5 text-[#023324] animate-spin shrink-0" />
                              ) : b.status === 'available' ? (
                                <button
                                  type="button"
                                  disabled={isAdded}
                                  onClick={() => {
                                    setAddedMap((p) => ({ ...p, [b.domain]: true }));
                                    onAddToCart(b.domain, b.firstYear, 'domain', {
                                      renewalNumeric: b.renewalNum,
                                      actionType: 'register',
                                    });
                                  }}
                                  className={`min-h-[36px] px-3 py-1.5 rounded text-[11.5px] font-bold cursor-pointer shrink-0 ${
                                    isAdded
                                      ? 'bg-[#023324] text-white'
                                      : 'bg-[#FFC700] text-[#141414]'
                                  }`}
                                >
                                  {isAdded ? 'Added' : b.firstYear}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onInspectWhois(b.domain)}
                                  className="min-h-[36px] px-3 py-1.5 rounded border border-neutral-300 bg-white text-[11px] font-bold text-[#141414] cursor-pointer shrink-0"
                                >
                                  WHOIS
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: TLD Pricing Breakdown Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#023324] text-white rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-black text-[36px] text-[#FFC700] leading-none">
                    {entry.tld}
                  </span>
                  {entry.saveBadge && (
                    <span className="bg-[#00A859] text-white text-[11.5px] font-extrabold px-3 py-1 rounded-lg">
                      {entry.saveBadge}
                    </span>
                  )}
                </div>
                <div className="text-[13.5px] text-emerald-100/80">
                  {entry.tag} · {entry.category} Extension
                </div>

                <div className="bg-white/10 border border-white/15 rounded-xl p-4 space-y-2.5 text-[13.5px]">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Registration (1st Year)</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[12px] text-white/50 line-through tabular-nums">
                        {entry.retail}
                      </span>
                      <span className="font-display font-extrabold text-[22px] text-[#FFC700] tabular-nums">
                        {entry.firstYear}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-white/80">Annual Renewal</span>
                    <span className="font-bold tabular-nums">{entry.renewal}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-white/80">Transfer (+1 Yr Extension)</span>
                    <span className="font-bold tabular-nums">{entry.transfer}/yr</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-white/80">WHOIS Privacy Protection</span>
                    <span className="font-extrabold text-[#4ADE80]">FREE Forever</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-white/80">ICANN Registry Fee</span>
                    <span className="font-semibold tabular-nums">
                      {icannApplicable ? '$0.18 / yr' : 'Exempt ($0.00)'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('domain-pricing')}
                    className="min-h-[44px] flex-1 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-[13px] px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    Compare All {TLD_CATALOG.length} TLDs
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('domain-transfer')}
                    className="min-h-[44px] flex-1 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13px] px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Transfer {entry.tld}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Target Audiences */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Free Lifetime WHOIS Privacy',
                desc: `Every ${entry.tld} domain shields your personal email, phone, and address from public spammers at $0.00/yr.`,
              },
              {
                icon: Globe,
                title: 'Anycast DNS & Email Forwarding',
                desc: `Instant global A, AAAA, CNAME, MX, and TXT management plus unlimited custom redirects and aliases.`,
              },
              {
                icon: Lock,
                title: 'Registrar Lock & DNSSEC Guard',
                desc: `Block unauthorized transfers with hardware-key 2FA and cryptographic DNSSEC protection.`,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-neutral-200 rounded-xl p-4 lg:p-6 min-w-0"
                >
                  <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                  </div>
                  <h2 className="font-display font-bold text-[15px] lg:text-[16px] text-[#141414] mb-1.5">
                    {item.title}
                  </h2>
                  <p className="text-[12.5px] lg:text-[13px] text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Related Extensions SEO Interlinking Grid */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] text-[#141414] leading-[1.15]">
                  Explore Related {entry.category} Extensions
                </h2>
                <p className="text-[13.5px] text-neutral-600 mt-0.5">
                  Compare alternative domain endings and protect your brand variations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('domain-pricing')}
                className="text-[13.5px] font-bold text-[#023324] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                Full Directory ({TLD_CATALOG.length} TLDs)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {relatedExtensions.map((rel) => (
                <button
                  key={rel.tld}
                  type="button"
                  onClick={() => onNavigate('tld-landing', tldToSlug(rel.tld))}
                  className="bg-white hover:bg-[#FAFBFB] border border-neutral-200 hover:border-[#023324]/40 rounded-xl p-4 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-[20px] text-[#023324]">
                      {rel.tld}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#023324]" />
                  </div>
                  <div className="text-[12px] text-neutral-500 mt-1">{rel.tag}</div>
                  <div className="font-bold text-[15px] text-[#141414] tabular-nums mt-2">
                    {rel.firstYear} <span className="text-[11px] font-normal text-neutral-500">/ 1st yr</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TLD FAQs */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] text-[#141414] text-center mb-8 leading-[1.15]">
            Frequently Asked Questions About {entry.tld} Domains
          </h2>
          <div className="space-y-3">
            {tldFaqs.map((faq, idx) => {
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
    </div>
  );
};
