import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  Check,
  ShieldCheck,
  Globe,
  ArrowRight,
  Lock,
  Sparkles,
  Server,
  Mail,
  Zap,
  RefreshCw,
  Plus,
  Minus,
  Loader2,
} from 'lucide-react';
import { PageId } from '../../types/navigation';
import {
  TLD_CATALOG,
  TldCategory,
  TldPricingEntry,
  parseDomainQuery,
  tldToSlug,
  generateBrandVariations,
  getTldEntry,
} from '../../data/domainsData';
import { checkLiveDomainAvailability } from '../../utils/whoisLookup';
import { QuickDomainRegisterModal } from '../QuickDomainRegisterModal';

interface DomainsPageProps {
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon',
    meta?: { renewalNumeric?: number; actionType?: 'register' | 'transfer' }
  ) => void;
  onNavigate?: (page: PageId, extra?: string) => void;
  onInspectWhois?: (domain: string) => void;
  initialSearchQuery?: string;
  searchTrigger?: number;
}

interface SearchMatchRow {
  domain: string;
  tld: string;
  category: TldCategory;
  firstYear: string;
  retail: string;
  renewal: string;
  saveBadge?: string;
  status: 'checking' | 'available' | 'taken' | 'idle';
}

interface BrandSuggestionRow {
  domain: string;
  status: 'checking' | 'available' | 'taken';
  firstYear: string;
  renewalNum: number;
}

type ConsoleTab = 'dns' | 'privacy' | 'forwarding';

const CONSOLE_DNS_ROWS = [
  { type: 'A', host: '@', value: '198.51.100.42', ttl: 'Automatic' },
  { type: 'CNAME', host: 'www', value: 'edge.hostxeon.net', ttl: 'Automatic' },
  { type: 'MX', host: '@', value: 'mx1.hostxeonmail.com (10)', ttl: '30 min' },
  { type: 'TXT', host: '@', value: 'v=spf1 include:_spf.hostxeon.com ~all', ttl: 'Automatic' },
];

const NAMING_GUIDE = [
  {
    step: '01',
    title: 'Keep It Short & Memorable',
    desc: 'Aim for 6–14 characters with easy pronunciation so visitors never mistype your web address.',
  },
  {
    step: '02',
    title: 'Avoid Hyphens & Confusing Numbers',
    desc: 'Clean words build stronger trust and look sharper on business cards, invoices, and social links.',
  },
  {
    step: '03',
    title: 'Pair Brand With The Right TLD',
    desc: 'Choose .com for global trust, .io or .ai for software and startups, or .pk / .uk for regional SEO.',
  },
  {
    step: '04',
    title: 'Protect Key Variations Early',
    desc: 'Register your primary domain plus top alternatives (.co, .net, .org) and redirect them automatically.',
  },
];

const DOMAIN_FAQS = [
  {
    q: 'How Quickly Does My Domain Go Live After Checkout?',
    a: 'Domains register instantaneously through our direct registry integration. Anycast DNS records and SSL certificates propagate globally within seconds.',
  },
  {
    q: 'Does HostXeon Charge Extra For WHOIS Privacy Protection?',
    a: 'Never. Every eligible domain includes free lifetime WHOIS Privacy Guard—masking your personal email, phone number, and street address from public directories.',
  },
  {
    q: 'Can I Manage DNS Without Buying Web Hosting?',
    a: 'Yes. Every registered domain comes with our full Anycast DNS Console, URL redirects, subdomain forwarding, and custom email routing at zero extra cost.',
  },
  {
    q: 'What Happens If My Preferred .com Name Is Already Taken?',
    a: 'You receive smart available brand variations and instant alternatives across 110+ TLDs—plus live WHOIS inspection or Transfer options right below your search.',
  },
];

function parseNumeric(val: string): number {
  const n = parseFloat(val.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 19.99;
}

export const DomainsPage: React.FC<DomainsPageProps> = ({
  onAddToCart,
  onNavigate,
  onInspectWhois,
  initialSearchQuery,
  searchTrigger,
}) => {
  const [query, setQuery] = useState(initialSearchQuery ?? '');
  const [results, setResults] = useState<{
    base: string;
    exact: SearchMatchRow;
    alternatives: SearchMatchRow[];
    suggestions: BrandSuggestionRow[];
  } | null>(null);
  const [resultCategory, setResultCategory] = useState<'All' | TldCategory>('All');
  const [showAllExtensions, setShowAllExtensions] = useState(false);
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [quickModalEntry, setQuickModalEntry] = useState<TldPricingEntry | null>(null);

  const [consoleTab, setConsoleTab] = useState<ConsoleTab>('dns');
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [lockEnabled, setLockEnabled] = useState(true);
  const [dnssecEnabled, setDnssecEnabled] = useState(true);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const activeRunIdRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);

  const probeAlternativeDomains = useCallback(
    (domainsToProbe: string[], runId: number) => {
      if (domainsToProbe.length === 0) return;

      setResults((curr) => {
        if (!curr || activeRunIdRef.current !== runId) return curr;
        const probeSet = new Set(domainsToProbe);
        return {
          ...curr,
          alternatives: curr.alternatives.map((alt) =>
            probeSet.has(alt.domain) && alt.status === 'idle'
              ? { ...alt, status: 'checking' }
              : alt
          ),
        };
      });

      domainsToProbe.forEach((domainName) => {
        checkLiveDomainAvailability(domainName).then((res) => {
          if (activeRunIdRef.current !== runId) return;
          setResults((curr) => {
            if (!curr) return curr;
            return {
              ...curr,
              alternatives: curr.alternatives.map((alt) =>
                alt.domain === domainName
                  ? { ...alt, status: res === 'available' ? 'available' : 'taken' }
                  : alt
              ),
            };
          });
        });
      });
    },
    []
  );

  const runSearch = useCallback(
    (raw: string) => {
      const cleaned = raw.trim();
      if (!cleaned) {
        activeRunIdRef.current += 1;
        setResults(null);
        return;
      }

      const runId = ++activeRunIdRef.current;
      const parsed = parseDomainQuery(cleaned);
      setShowAllExtensions(false);

      const exactEntry = getTldEntry(parsed.requestedTld);
      const exactCandidate: SearchMatchRow = {
        domain: parsed.exactDomain,
        tld: parsed.requestedTld,
        category: exactEntry?.category ?? 'Popular',
        firstYear: `${exactEntry?.firstYear ?? '$9.99'}/yr`,
        retail: exactEntry?.retail ?? '$19.99',
        renewal: exactEntry?.renewal ?? '$19.99/yr',
        saveBadge: exactEntry?.saveBadge,
        status: 'checking',
      };

      const initialBatchCount = 12;
      const rawAlternatives: SearchMatchRow[] = TLD_CATALOG.filter(
        (entry) => `${parsed.base}${entry.tld}` !== parsed.exactDomain
      ).map((entry, idx) => ({
        domain: `${parsed.base}${entry.tld}`,
        tld: entry.tld,
        category: entry.category,
        firstYear: `${entry.firstYear}/yr`,
        retail: entry.retail,
        renewal: entry.renewal,
        saveBadge: entry.saveBadge,
        status: idx < initialBatchCount ? 'checking' : 'idle',
      }));

      const suggestionNames = generateBrandVariations(parsed.base);
      const initialSuggestions: BrandSuggestionRow[] = suggestionNames.map((domain) => {
        const ext = `.${domain.split('.').slice(1).join('.')}`;
        const match = getTldEntry(ext);
        return {
          domain,
          status: 'checking',
          firstYear: `${match?.firstYear ?? '$9.99'}/yr`,
          renewalNum: parseNumeric(match?.renewal ?? '$19.99'),
        };
      });

      // Immediately render progressive result cards & skeleton rows
      setResults({
        base: parsed.base,
        exact: exactCandidate,
        alternatives: rawAlternatives,
        suggestions: initialSuggestions,
      });

      // 1. Primary Exact Domain Check (resolves first)
      checkLiveDomainAvailability(parsed.exactDomain).then((exactStatus) => {
        if (activeRunIdRef.current !== runId) return;
        setResults((curr) =>
          curr
            ? {
                ...curr,
                exact: {
                  ...curr.exact,
                  status: exactStatus === 'available' ? 'available' : 'taken',
                },
              }
            : curr
        );
      });

      // 2. Progressive Row-by-Row Top 12 Alternative TLDs
      probeAlternativeDomains(
        rawAlternatives.slice(0, initialBatchCount).map((a) => a.domain),
        runId
      );

      // 3. Progressive Smart Brand Variations
      suggestionNames.forEach((sDomain) => {
        checkLiveDomainAvailability(sDomain).then((sStatus) => {
          if (activeRunIdRef.current !== runId) return;
          setResults((curr) =>
            curr
              ? {
                  ...curr,
                  suggestions: curr.suggestions.map((s) =>
                    s.domain === sDomain
                      ? { ...s, status: sStatus === 'available' ? 'available' : 'taken' }
                      : s
                  ),
                }
              : curr
          );
        });
      });
    },
    [probeAlternativeDomains]
  );

  // Lazy live-check any newly visible 'idle' rows when switching categories or expanding list
  useEffect(() => {
    if (!results) return;
    const filtered = results.alternatives.filter(
      (r) => resultCategory === 'All' || r.category === resultCategory
    );
    const visible =
      showAllExtensions || resultCategory !== 'All'
        ? filtered
        : filtered.slice(0, 16);
    const idleDomains = visible
      .filter((r) => r.status === 'idle')
      .slice(0, 16)
      .map((r) => r.domain);

    if (idleDomains.length > 0) {
      probeAlternativeDomains(idleDomains, activeRunIdRef.current);
    }
  }, [resultCategory, showAllExtensions, results, probeAlternativeDomains]);

  useEffect(() => {
    if (searchTrigger && searchTrigger > 0) {
      if (debounceTimerRef.current) window.clearTimeout(debounceTimerRef.current);
      const next = initialSearchQuery ?? '';
      setQuery(next);
      runSearch(next);
    }
  }, [searchTrigger, initialSearchQuery, runSearch]);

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
        setResults(null);
      }
      return;
    }

    debounceTimerRef.current = window.setTimeout(() => {
      runSearch(val);
    }, 1200);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (!query.trim()) return;
    runSearch(query);
  };

  const isExactChecking = results?.exact.status === 'checking';

  const filteredAlternatives =
    results?.alternatives.filter(
      (r) => resultCategory === 'All' || r.category === resultCategory
    ) ?? [];

  const visibleAlternatives =
    showAllExtensions || resultCategory !== 'All'
      ? filteredAlternatives
      : filteredAlternatives.slice(0, 16);

  const addedDomainCount = Object.values(added).filter(Boolean).length;

  return (
    <div className="w-full bg-white">
      {/* Namecheap-Style Domain Search Studio Hero */}
      <section
        className="w-full py-12 sm:py-16 border-b border-neutral-200"
        style={{
          background: 'linear-gradient(180deg, #F0F6F3 0%, #FFFFFF 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>Live Domain Name Search</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">{TLD_CATALOG.length} Extensions</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Instant Auto-Check</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-4 text-balance">
              Find Your Perfect Domain Name
            </h1>
            <p className="text-neutral-600 text-[15px] sm:text-[17px] mb-8 leading-relaxed">
              Type any brand idea to see instant live availability across {TLD_CATALOG.length} global and country extensions—every domain includes lifetime WHOIS privacy free.
            </p>
          </div>

          {/* Search Box */}
          <form
            onSubmit={handleSearch}
            className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 bg-white rounded-2xl p-2 shadow-lg border-2 border-[#023324]"
          >
            <div className="flex items-center flex-1 min-w-0">
              <Search className="w-5 h-5 text-[#023324] shrink-0 ml-3 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Start typing a domain or brand name (auto-checks in 1s)..."
                className="flex-1 bg-transparent text-[16px] sm:text-[15px] text-[#141414] placeholder:text-neutral-400 focus:outline-none py-2.5 min-w-0 pr-2"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14px] px-7 py-3 rounded-xl cursor-pointer shrink-0 w-full sm:w-auto transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              {isExactChecking && <Loader2 className="w-4 h-4 animate-spin" />}
              {isExactChecking ? 'Checking...' : 'Search'}
            </button>
          </form>

          {/* Promo TLD Quick Chips (Click opens SEO TLD Landing Page) */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {TLD_CATALOG.slice(0, 8).map((item) => (
              <button
                key={item.tld}
                type="button"
                onClick={() => {
                  if (query.trim()) {
                    const base = parseDomainQuery(query).base;
                    const next = `${base}${item.tld}`;
                    setQuery(next);
                    runSearch(next);
                  } else if (onNavigate) {
                    onNavigate('tld-landing', tldToSlug(item.tld));
                  }
                }}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F2F7F4] border border-neutral-200 hover:border-[#023324]/40 rounded-lg px-3.5 py-2 cursor-pointer transition-colors shadow-2xs"
              >
                <span className="text-[13px] font-extrabold text-[#023324]">
                  {item.tld}
                </span>
                <span className="text-[12.5px] font-semibold text-[#141414] tabular-nums">
                  {item.firstYear}
                </span>
              </button>
            ))}
          </div>

          {/* Progressive Hybrid Results Panel (Hostinger Verdict + Namecheap Multi-TLD Rows) */}
          {results && (
            <div className="mt-8 max-w-4xl mx-auto space-y-5">
              {/* Primary Exact Match Verdict Card */}
              <div
                className={`rounded-2xl p-5 sm:p-6 border-2 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                  results.exact.status === 'available'
                    ? 'bg-white border-[#00A859]'
                    : results.exact.status === 'checking'
                    ? 'bg-white border-[#023324]/40'
                    : 'bg-neutral-50 border-neutral-300'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded inline-flex items-center gap-1.5 ${
                        results.exact.status === 'available'
                          ? 'bg-[#E8F5EE] text-[#00A859]'
                          : results.exact.status === 'checking'
                          ? 'bg-[#F0F6F3] text-[#023324]'
                          : 'bg-neutral-200 text-neutral-700'
                      }`}
                    >
                      {results.exact.status === 'checking' && (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      )}
                      {results.exact.status === 'checking'
                        ? 'Checking Live Registry...'
                        : results.exact.status === 'available'
                        ? 'Available for Registration'
                        : 'Already Registered'}
                    </span>
                    {results.exact.status === 'available' && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#023324]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00A859]" />
                        Free WHOIS Privacy Forever
                      </span>
                    )}
                  </div>
                  <div className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#141414] break-all">
                    {results.exact.domain}
                  </div>
                  <div className="text-[12.5px] text-neutral-500">
                    {results.exact.status === 'checking' ? (
                      'Querying authoritative DNS & ICANN RDAP records...'
                    ) : results.exact.status === 'available' ? (
                      <>
                        First-year intro price · Renews at {results.exact.renewal}
                        {onNavigate && (
                          <>
                            {' · '}
                            <button
                              type="button"
                              onClick={() => onNavigate('hosting')}
                              className="font-bold text-[#023324] hover:underline cursor-pointer"
                            >
                              Get 1st year FREE with Cloud Hosting →
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      'Already owned? Inspect live registration ownership or transfer it here.'
                    )}
                  </div>
                </div>

                {results.exact.status === 'checking' ? (
                  <div className="h-11 w-32 rounded-xl bg-neutral-100 animate-pulse shrink-0" />
                ) : results.exact.status === 'available' ? (
                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <div className="text-left md:text-right">
                      {results.exact.saveBadge && (
                        <div className="text-[11px] font-extrabold text-[#00A859]">
                          {results.exact.saveBadge} ·{' '}
                          <span className="line-through text-neutral-400 font-normal">
                            {results.exact.retail}
                          </span>
                        </div>
                      )}
                      <div className="font-display font-extrabold text-[24px] text-[#141414] tabular-nums leading-none mt-0.5">
                        {results.exact.firstYear}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!!added[results.exact.domain]}
                      onClick={() => {
                        setAdded((prev) => ({
                          ...prev,
                          [results.exact.domain]: true,
                        }));
                        onAddToCart(
                          results.exact.domain,
                          results.exact.firstYear,
                          'domain',
                          {
                            renewalNumeric: parseNumeric(results.exact.renewal),
                            actionType: 'register',
                          }
                        );
                      }}
                      className={`min-h-[46px] px-6 py-3 rounded-xl text-[13.5px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        added[results.exact.domain]
                          ? 'bg-[#023324] text-white'
                          : 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                      }`}
                    >
                      {added[results.exact.domain] ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="w-4 h-4" /> Added to Cart
                        </span>
                      ) : (
                        'Add to Cart'
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (onInspectWhois) {
                          onInspectWhois(results.exact.domain);
                        } else if (onNavigate) {
                          onNavigate('whois');
                        }
                      }}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-white border border-neutral-300 text-[13px] font-bold text-[#141414] hover:bg-neutral-50 cursor-pointer"
                    >
                      Live WHOIS Lookup
                    </button>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('domain-transfer')}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#023324] text-white text-[13px] font-bold hover:bg-[#044733] cursor-pointer"
                      >
                        Transfer Domain
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Smart Brand Suggestions (progressive while taken or checking) */}
              {results.exact.status === 'taken' &&
                results.suggestions.some((s) => s.status !== 'taken') && (
                  <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs space-y-3">
                    <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#023324]">
                      <Sparkles className="w-4 h-4 text-[#00A859]" />
                      <span>Available Smart Brand Name Ideas</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {results.suggestions
                        .filter((s) => s.status !== 'taken')
                        .map((s) => {
                          const isAdded = !!added[s.domain];
                          return (
                            <div
                              key={s.domain}
                              className="bg-[#F7F8F7] border border-neutral-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-[13.5px] text-[#141414] truncate">
                                  {s.domain}
                                </div>
                                <div className="text-[11.5px] text-[#00A859] font-bold tabular-nums">
                                  {s.status === 'checking' ? 'Checking...' : s.firstYear}
                                </div>
                              </div>
                              {s.status === 'checking' ? (
                                <Loader2 className="w-4 h-4 text-[#023324] animate-spin shrink-0" />
                              ) : (
                                <button
                                  type="button"
                                  disabled={isAdded}
                                  onClick={() => {
                                    setAdded((p) => ({ ...p, [s.domain]: true }));
                                    onAddToCart(s.domain, s.firstYear, 'domain', {
                                      renewalNumeric: s.renewalNum,
                                      actionType: 'register',
                                    });
                                  }}
                                  className={`min-h-[34px] px-3 py-1 rounded-lg text-[12px] font-bold cursor-pointer shrink-0 ${
                                    isAdded
                                      ? 'bg-[#023324] text-white'
                                      : 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                                  }`}
                                >
                                  {isAdded ? 'Added' : '+ Add'}
                                </button>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

              {/* Progressive Namecheap-Style Alternative Extensions List with Category Tabs */}
              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-md">
                <div className="px-5 py-4 bg-[#FAFBFB] border-b border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#023324]" />
                    <span className="font-display font-bold text-[15px] text-[#141414]">
                      Explore {filteredAlternatives.length} More Extensions
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      ['All', 'Popular', 'Tech & Dev', 'Business', 'Creative', 'Country'] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setResultCategory(cat)}
                        className={`px-3 py-1 rounded-lg text-[12px] font-bold transition-colors cursor-pointer ${
                          resultCategory === cat
                            ? 'bg-[#023324] text-white'
                            : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-neutral-100">
                  {visibleAlternatives.map((r) => {
                    const isAdded = !!added[r.domain];
                    const isCheckingRow = r.status === 'checking' || r.status === 'idle';
                    const isAvailableRow = r.status === 'available';
                    return (
                      <div
                        key={r.domain}
                        className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:bg-[#FAFBFB] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-[15.5px] text-[#141414] break-all">
                              {r.domain}
                            </span>
                            {r.status === 'checking' ? (
                              <span className="bg-[#F0F6F3] text-[#023324] text-[10px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1">
                                <Loader2 className="w-2.5 h-2.5 animate-spin" />
                                Checking
                              </span>
                            ) : r.status !== 'idle' ? (
                              <span
                                className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                                  isAvailableRow
                                    ? 'bg-[#E8F5EE] text-[#00A859]'
                                    : 'bg-neutral-200 text-neutral-700'
                                }`}
                              >
                                {isAvailableRow ? 'Available' : 'Taken'}
                              </span>
                            ) : null}
                            {r.saveBadge && r.status !== 'taken' && (
                              <span className="bg-[#F0F6F3] text-[#023324] text-[10.5px] font-bold px-2 py-0.5 rounded">
                                {r.saveBadge}
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-neutral-500 mt-0.5">
                            {r.status === 'taken'
                              ? 'Already registered'
                              : `Free WHOIS Privacy · Renews at ${r.renewal}`}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <div className="text-[15px] font-extrabold text-[#141414] tabular-nums">
                              {r.status === 'taken' ? 'Taken' : r.firstYear}
                            </div>
                            {r.status !== 'taken' && (
                              <div className="text-[11px] text-neutral-400 line-through tabular-nums">
                                {r.retail}
                              </div>
                            )}
                          </div>

                          {isCheckingRow ? (
                            <div className="min-h-[42px] w-24 rounded-lg bg-neutral-100 flex items-center justify-center">
                              <Loader2 className="w-4 h-4 text-neutral-400 animate-spin" />
                            </div>
                          ) : isAvailableRow ? (
                            <button
                              type="button"
                              disabled={isAdded}
                              onClick={() => {
                                setAdded((prev) => ({ ...prev, [r.domain]: true }));
                                onAddToCart(r.domain, r.firstYear, 'domain', {
                                  renewalNumeric: parseNumeric(r.renewal),
                                  actionType: 'register',
                                });
                              }}
                              className={`min-h-[42px] px-4 py-2 rounded-lg text-[12.5px] font-bold cursor-pointer whitespace-nowrap ${
                                isAdded
                                  ? 'bg-[#023324] text-white'
                                  : 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                              }`}
                            >
                              {isAdded ? (
                                <span className="inline-flex items-center gap-1">
                                  <Check className="w-3.5 h-3.5" /> Added
                                </span>
                              ) : (
                                'Add to Cart'
                              )}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                if (onInspectWhois) onInspectWhois(r.domain);
                              }}
                              className="min-h-[42px] px-3.5 py-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-[12px] font-bold text-[#141414] cursor-pointer"
                            >
                              WHOIS
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {resultCategory === 'All' &&
                  !showAllExtensions &&
                  filteredAlternatives.length > 16 && (
                    <div className="px-5 py-4 bg-[#FAFBFB] border-t border-neutral-200 text-center">
                      <button
                        type="button"
                        onClick={() => setShowAllExtensions(true)}
                        className="min-h-[40px] px-5 py-2 rounded-xl bg-white border border-neutral-300 hover:border-[#023324] text-[13px] font-bold text-[#023324] cursor-pointer"
                      >
                        Show &amp; Check All {filteredAlternatives.length} Extensions
                      </button>
                    </div>
                  )}
              </div>

              {/* Inline Hostinger-Style Post-Selection Action Strip */}
              {addedDomainCount > 0 && onNavigate && (
                <div className="bg-[#023324] text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                  <div className="text-[13.5px]">
                    <span className="font-extrabold text-[#FFC700]">
                      {addedDomainCount} {addedDomainCount === 1 ? 'domain' : 'domains'} selected
                    </span>{' '}
                    · Need NVMe hosting or business email for your new domain?
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('hosting')}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold cursor-pointer"
                    >
                      Add Hosting Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('checkout')}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] text-xs font-extrabold cursor-pointer inline-flex items-center gap-1"
                    >
                      Continue to Cart <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Cross-Links to Dedicated Domain Pages */}
          {onNavigate && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[13.5px] font-semibold text-[#023324]">
              <button
                type="button"
                onClick={() => onNavigate('domain-pricing')}
                className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
              >
                Compare All {TLD_CATALOG.length} Domain Prices
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('domain-transfer')}
                className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
              >
                Transfer an Existing Domain
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('whois')}
                className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
              >
                Live WHOIS Domain Lookup
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Popular TLD Snapshot & SEO Landing Links */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-[#F7F8F7] border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Popular Domain Extensions On Sale
              </h2>
              <p className="text-[14.5px] text-neutral-600 mt-1">
                First-year promo rates with transparent renewals and lifetime WHOIS privacy.
              </p>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('domain-pricing')}
                className="text-[13.5px] font-bold text-[#023324] inline-flex items-center gap-1.5 hover:underline cursor-pointer self-start sm:self-auto"
              >
                View All {TLD_CATALOG.length} TLD Prices
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
            {TLD_CATALOG.slice(0, 8).map((item) => (
              <div
                key={item.tld}
                className="bg-white border border-neutral-200 rounded-xl p-4 lg:p-5 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate && onNavigate('tld-landing', tldToSlug(item.tld))
                      }
                      className="font-display font-extrabold text-[19px] lg:text-[22px] text-[#023324] hover:underline cursor-pointer truncate"
                    >
                      {item.tld}
                    </button>
                    {item.saveBadge ? (
                      <span className="bg-[#E8F5EE] text-[#023324] text-[10px] lg:text-[10.5px] font-bold px-2 py-0.5 rounded shrink-0">
                        {item.saveBadge}
                      </span>
                    ) : (
                      <span className="text-[10.5px] lg:text-[11px] font-semibold text-neutral-500 truncate">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-display font-extrabold text-[21px] lg:text-[24px] text-[#141414] tabular-nums">
                      {item.firstYear}
                    </span>
                    <span className="text-[11.5px] lg:text-[12px] text-neutral-500">/ 1st yr</span>
                    <span className="text-[11px] lg:text-[11.5px] text-neutral-400 line-through tabular-nums ml-auto">
                      {item.retail}
                    </span>
                  </div>
                  <div className="text-[11px] lg:text-[11.5px] text-neutral-500 mt-1 tabular-nums">
                    Renews at {item.renewal}
                  </div>
                </div>

                <div className="mt-4 lg:mt-5 flex gap-1.5 lg:gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickModalEntry(item)}
                    className="flex-1 min-h-[38px] lg:min-h-[40px] bg-[#F7F8F7] hover:bg-[#FFC700] text-[#141414] font-bold text-[11.5px] lg:text-[12.5px] py-1.5 lg:py-2 px-2 rounded-lg border border-neutral-200 transition-colors cursor-pointer truncate"
                  >
                    Register {item.tld}
                  </button>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('tld-landing', tldToSlug(item.tld))}
                      aria-label={`View ${item.tld} guide`}
                      className="min-h-[38px] lg:min-h-[40px] px-2.5 lg:px-3 rounded-lg bg-white border border-neutral-200 hover:border-[#023324] text-[#023324] text-[11.5px] lg:text-[12px] font-bold cursor-pointer shrink-0"
                    >
                      Info
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 lg:gap-5 mt-10 sm:mt-12">
            {[
              {
                icon: ShieldCheck,
                title: 'Free Domain Privacy Forever',
                desc: 'We mask your personal name, email, and street address in public WHOIS directories for life at $0.00.',
              },
              {
                icon: Globe,
                title: 'Fast Anycast DNS & DNSSEC',
                desc: 'Edit A, AAAA, CNAME, MX, SRV, and TXT records with instant global Anycast replication and cryptographic signing.',
              },
              {
                icon: Lock,
                title: 'Registrar Lock & 2FA Security',
                desc: 'Protect your domain against unauthorized hijacking or transfers with hardware-key 2FA & 1-click lock defense.',
              },
              {
                icon: Mail,
                title: 'Free Email & URL Forwarding',
                desc: 'Create unlimited custom forwarding addresses (hello@yourdomain) and 301/302 web redirects instantly.',
              },
              {
                icon: RefreshCw,
                title: 'Automated Renewal Safety Net',
                desc: 'Prevent accidental expiry with configurable auto-renew alerts and generous registry grace periods.',
              },
              {
                icon: Zap,
                title: '1-Click Hosting & AI Connect',
                desc: 'Point any newly registered domain directly to HostXeon Cloud Hosting, WordPress, or Xeon AI Builder.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white border border-neutral-200 rounded-xl p-4 lg:p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-[15px] text-[#141414] mb-1">
                    {feat.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Namecheap-Style Domain Control Panel Preview */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-wider text-[#023324]">
                <Server className="w-4 h-4 text-[#00A859]" />
                Domain Control Console
              </div>
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Clean, Namecheap-Style Domain Management Built In
              </h2>
              <p className="text-[15px] text-neutral-600 leading-relaxed">
                No cluttered menus or hidden tabs. Manage nameservers, Advanced DNS records, Domain Lock, and URL redirects from one clean workspace.
              </p>

              <div className="space-y-2.5 pt-1">
                {[
                  { id: 'dns' as ConsoleTab, label: 'Advanced DNS Records Manager' },
                  { id: 'privacy' as ConsoleTab, label: 'WHOIS Privacy & Lock Security' },
                  { id: 'forwarding' as ConsoleTab, label: 'URL & Email Forwarding Rules' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setConsoleTab(tab.id)}
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border text-left font-bold text-[13.5px] flex items-center justify-between transition-colors cursor-pointer ${
                      consoleTab === tab.id
                        ? 'bg-[#023324] border-[#023324] text-white'
                        : 'bg-[#F7F8F7] border-neutral-200 text-[#141414] hover:border-[#023324]/40'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${
                        consoleTab === tab.id ? 'text-[#FFC700]' : 'text-neutral-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F7F8F7] border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-neutral-200">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      Sample Managed Domain
                    </div>
                    <div className="font-display font-extrabold text-[20px] text-[#023324]">
                      northstarstudio.com
                    </div>
                  </div>
                  <span className="bg-[#E8F5EE] text-[#00A859] text-[12px] font-bold px-3 py-1 rounded-lg">
                    Anycast DNS Active · 14ms
                  </span>
                </div>

                {consoleTab === 'dns' && (
                  <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <div className="min-w-[460px]">
                        <div className="grid grid-cols-12 bg-[#023324] text-white text-[11.5px] font-bold py-2.5 px-4">
                          <div className="col-span-2">Type</div>
                          <div className="col-span-2">Host</div>
                          <div className="col-span-6">Value / Target</div>
                          <div className="col-span-2 text-right">TTL</div>
                        </div>
                        <div className="divide-y divide-neutral-100 text-[12.5px]">
                          {CONSOLE_DNS_ROWS.map((r) => (
                            <div
                              key={`${r.type}-${r.host}`}
                              className="grid grid-cols-12 items-center py-3 px-4"
                            >
                              <div className="col-span-2 font-mono font-bold text-[#023324]">
                                {r.type}
                              </div>
                              <div className="col-span-2 font-mono text-neutral-600">
                                {r.host}
                              </div>
                              <div className="col-span-6 font-mono text-[#141414] truncate pr-2">
                                {r.value}
                              </div>
                              <div className="col-span-2 text-right text-neutral-500">
                                {r.ttl}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {consoleTab === 'privacy' && (
                  <div className="space-y-3">
                    {[
                      {
                        label: 'WHOIS Privacy Protection',
                        desc: 'Redacts owner name, phone & street address in public lookups ($0.00/yr)',
                        enabled: privacyEnabled,
                        toggle: () => setPrivacyEnabled((v) => !v),
                      },
                      {
                        label: 'Registrar Transfer Lock',
                        desc: 'Blocks unauthorized domain transfers until unlocked with 2FA verification',
                        enabled: lockEnabled,
                        toggle: () => setLockEnabled((v) => !v),
                      },
                      {
                        label: 'DNSSEC Cryptographic Signing',
                        desc: 'Prevents DNS spoofing & cache poisoning at all global resolver nodes',
                        enabled: dnssecEnabled,
                        toggle: () => setDnssecEnabled((v) => !v),
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
                      >
                        <div>
                          <div className="font-bold text-[14px] text-[#141414]">
                            {item.label}
                          </div>
                          <div className="text-[12px] text-neutral-500 mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={item.toggle}
                          className={`min-h-[36px] px-4 py-1.5 rounded-lg text-[12px] font-extrabold shrink-0 cursor-pointer transition-colors ${
                            item.enabled
                              ? 'bg-[#023324] text-[#FFC700]'
                              : 'bg-neutral-200 text-neutral-700'
                          }`}
                        >
                          {item.enabled ? 'ENABLED' : 'OFF'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {consoleTab === 'forwarding' && (
                  <div className="space-y-3">
                    <div className="bg-white border border-neutral-200 rounded-xl p-4">
                      <div className="text-[11.5px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        URL Redirect Rule (301 Permanent)
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[13px] font-mono">
                        <span className="bg-[#F7F8F7] px-3 py-1.5 rounded-lg border border-neutral-200 text-[#141414]">
                          northstarstudio.co/*
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#023324]" />
                        <span className="bg-[#E8F5EE] px-3 py-1.5 rounded-lg text-[#023324] font-bold">
                          https://northstarstudio.com/$1
                        </span>
                      </div>
                    </div>
                    <div className="bg-white border border-neutral-200 rounded-xl p-4">
                      <div className="text-[11.5px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        Email Alias Routing
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[13px] font-mono">
                        <span className="bg-[#F7F8F7] px-3 py-1.5 rounded-lg border border-neutral-200 text-[#141414]">
                          hello@northstarstudio.com
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#023324]" />
                        <span className="bg-[#E8F5EE] px-3 py-1.5 rounded-lg text-[#023324] font-bold">
                          team-inbox@northstarstudio.com
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Guide to Picking a Winning Domain */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-[#F7F8F7] border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
              4 Tips For Choosing The Right Domain Name
            </h2>
            <p className="text-[14.5px] text-neutral-600 mt-1.5">
              Follow these practical guidelines before locking in your brand address.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-5">
            {NAMING_GUIDE.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-neutral-200 rounded-xl p-4 lg:p-6 min-w-0"
              >
                <div className="font-display font-extrabold text-[17px] lg:text-[19px] text-[#023324] tabular-nums mb-1.5 lg:mb-2">
                  {item.step}.
                </div>
                <h3 className="font-display font-bold text-[14.5px] lg:text-[15.5px] text-[#141414] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[12.5px] lg:text-[13px] text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Registration FAQs */}
      <section className="w-full py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
              Domain Registration Questions
            </h2>
            <p className="text-[14px] text-neutral-600 mt-1">
              Answers on domain activation, DNS propagation, privacy, and renewals.
            </p>
          </div>

          <div className="space-y-3">
            {DOMAIN_FAQS.map((faq, idx) => {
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
        entry={quickModalEntry}
        onClose={() => setQuickModalEntry(null)}
        onConfirmAdd={(domainName, entry) => {
          onAddToCart(domainName, `${entry.firstYear}/yr`, 'domain', {
            renewalNumeric: parseNumeric(entry.renewal),
            actionType: 'register',
          });
        }}
      />
    </div>
  );
};
