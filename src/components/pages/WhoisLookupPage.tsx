import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  Globe,
  ArrowRight,
  Copy,
  Check,
  Lock,
  Loader2,
  AlertCircle,
  Plus,
  Minus,
} from 'lucide-react';
import { PageId } from '../../types/navigation';
import { fetchRealWhois, LiveWhoisResult } from '../../utils/whoisLookup';

interface WhoisLookupPageProps {
  onNavigate: (page: PageId, extra?: string) => void;
  onAddToCart?: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon'
  ) => void;
  initialDomain?: string;
  lookupTrigger?: number;
}

const EXAMPLE_DOMAINS = ['google.com', 'wikipedia.org', 'openai.ai', 'web.dev'];

const EPP_STATUS_GUIDE = [
  {
    code: 'clientTransferProhibited',
    meaning: 'Domain is safely locked against unauthorized transfers—must be unlocked before moving registrars.',
  },
  {
    code: 'clientDeleteProhibited',
    meaning: 'Protects your registration from accidental or malicious deletion at the registry level.',
  },
  {
    code: 'clientUpdateProhibited',
    meaning: 'Prevents changes to nameservers or contact records until disabled by the owner.',
  },
  {
    code: 'ok / active',
    meaning: 'Standard healthy domain state with no pending restrictions, locks, or renewal holds.',
  },
];

const WHOIS_FAQS = [
  {
    q: 'What Is RDAP And How Does It Differ From Legacy WHOIS?',
    a: 'RDAP (Registration Data Access Protocol) is the modern ICANN replacement for legacy port-43 WHOIS. HostXeon queries authoritative registry RDAP endpoints and DNS records live for accurate dates, registrar IANA IDs, and nameservers.',
  },
  {
    q: 'Why Are Personal Names & Addresses Redacted On Registered Domains?',
    a: 'Modern registrars and GDPR/ICANN privacy rules automatically redact personal registrant details to shield domain owners from spam, phishing, and scraping.',
  },
  {
    q: 'Can I See When A Taken Domain Is Scheduled To Expire?',
    a: 'Yes. For supported RDAP registries, the live lookup above reports both the Registered On creation timestamp and the Expires On date.',
  },
  {
    q: 'How Do I Hide My Own Personal Information In Public WHOIS?',
    a: 'Every domain registered with or transferred to HostXeon receives lifetime WHOIS Privacy Guard completely free—automatically replacing your personal details with our privacy shield.',
  },
];

export const WhoisLookupPage: React.FC<WhoisLookupPageProps> = ({
  onNavigate,
  onAddToCart,
  initialDomain,
  lookupTrigger,
}) => {
  const [query, setQuery] = useState(initialDomain ?? '');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LiveWhoisResult | null>(null);
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  React.useEffect(() => {
    if (lookupTrigger && lookupTrigger > 0 && initialDomain) {
      setQuery(initialDomain);
      runLiveLookup(initialDomain);
    }
  }, [lookupTrigger, initialDomain]);

  const runLiveLookup = async (rawDomain: string) => {
    const trimmed = rawDomain.trim();
    if (!trimmed) return;

    setLoading(true);
    setErrorMsg(null);
    setCopiedRaw(false);
    setAddedToCart(false);

    try {
      const liveData = await fetchRealWhois(trimmed);
      setRecord(liveData);
    } catch {
      setErrorMsg(
        'Unable to reach the domain registry right now. Please check the domain spelling and try again.'
      );
      setRecord(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    runLiveLookup(query);
  };

  const handleCopyRaw = async () => {
    if (!record) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(record.rawOutput);
      }
    } catch {
      // ignore clipboard error
    }
    setCopiedRaw(true);
    window.setTimeout(() => setCopiedRaw(false), 2000);
  };

  return (
    <div className="w-full bg-white">
      {/* Centered Real Live WHOIS & RDAP Search Header */}
      <section
        className="w-full border-b border-neutral-200 py-12 sm:py-16"
        style={{
          background: 'linear-gradient(180deg, #F0F6F3 0%, #FFFFFF 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
            <span>WHOIS Lookup</span>
            <span aria-hidden="true" className="text-neutral-300">·</span>
            <span className="text-neutral-600">Live ICANN RDAP &amp; DNS Registry Query</span>
          </div>

          <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-4 max-w-3xl mx-auto text-balance">
            Check Real Domain Ownership, Registrar &amp; Expiry
          </h1>

          <p className="text-neutral-600 text-[15px] sm:text-[17px] max-w-2xl mx-auto mb-8 leading-relaxed">
            Query live authoritative registry records for any domain—inspect registrar details, registration &amp; expiry dates, nameservers, and DNSSEC status.
          </p>

          <form
            onSubmit={handleLookup}
            className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 bg-white rounded-2xl p-2 border-2 border-[#023324] shadow-lg"
          >
            <div className="flex items-center flex-1 min-w-0">
              <Search className="w-5 h-5 text-[#023324] shrink-0 ml-3 mr-3" />
              <input
                type="text"
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter domain name to inspect (e.g. google.com)"
                className="flex-1 bg-transparent text-[16px] sm:text-[15px] text-[#141414] placeholder:text-neutral-400 focus:outline-none py-2.5 min-w-0 pr-2"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] disabled:opacity-70 text-[#141414] font-extrabold text-[14px] px-7 py-3 rounded-xl cursor-pointer shrink-0 w-full sm:w-auto transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Looking Up...' : 'WHOIS Lookup'}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-[12.5px] text-neutral-600">
            <span className="font-medium text-neutral-500">Try a live lookup:</span>
            {EXAMPLE_DOMAINS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setQuery(sample);
                  runLiveLookup(sample);
                }}
                className="min-h-[38px] font-mono font-semibold text-[#023324] bg-white border border-neutral-200 hover:border-[#023324] px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Live WHOIS Result / Ready State Section */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-center gap-3 text-red-800 text-[14px] font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {loading && (
            <div className="bg-white border border-neutral-200 rounded-2xl p-12 text-center space-y-3 shadow-2xs">
              <Loader2 className="w-8 h-8 text-[#023324] animate-spin mx-auto" />
              <div className="font-display font-bold text-[17px] text-[#141414]">
                Querying Authoritative Registry...
              </div>
              <p className="text-[13px] text-neutral-500">
                Fetching live RDAP &amp; DNS delegation data for {query}
              </p>
            </div>
          )}

          {!loading && record && (
            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="bg-[#023324] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFC700]">
                      {record.registered
                        ? `Live ${record.source}`
                        : 'Domain Available For Registration'}
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] break-all">
                    {record.domain}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {!record.registered && onAddToCart ? (
                    <button
                      type="button"
                      disabled={addedToCart}
                      onClick={() => {
                        setAddedToCart(true);
                        onAddToCart(record.domain, record.promoPrice, 'domain');
                      }}
                      className={`min-h-[40px] px-4 py-2 rounded-lg text-[13px] font-extrabold cursor-pointer ${
                        addedToCart
                          ? 'bg-[#00A859] text-white'
                          : 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                      }`}
                    >
                      {addedToCart
                        ? 'Added to Cart ✓'
                        : `Register Now (${record.promoPrice})`}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('domain-transfer')}
                      className="min-h-[40px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13px] px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Transfer This Domain
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('domains')}
                    className="min-h-[40px] bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-[13px] px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Search Other TLDs
                  </button>
                </div>
              </div>

              {record.registered ? (
                <>
                  <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-[13px]">
                    <div className="space-y-3">
                      <h3 className="font-display font-bold text-[14.5px] text-[#023324] pb-2 border-b border-neutral-200">
                        Domain Information &amp; Dates
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                        <span className="text-neutral-500 shrink-0">Registrar</span>
                        <span className="font-semibold sm:text-right break-words">
                          {record.registrar || 'Protected / Registry Direct'}
                        </span>
                      </div>
                      {record.registryId && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">Registry Domain ID</span>
                          <span className="font-mono tabular-nums break-all sm:text-right">
                            {record.registryId}
                          </span>
                        </div>
                      )}
                      {record.ianaId && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">IANA ID</span>
                          <span className="font-mono tabular-nums">{record.ianaId}</span>
                        </div>
                      )}
                      {record.created && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">Registered On</span>
                          <span className="font-mono tabular-nums">
                            {record.created.slice(0, 10)}
                          </span>
                        </div>
                      )}
                      {record.updated && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">Last Updated</span>
                          <span className="font-mono tabular-nums">
                            {record.updated.slice(0, 10)}
                          </span>
                        </div>
                      )}
                      {record.expires && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">Expires On</span>
                          <span className="font-mono font-bold text-[#023324] tabular-nums">
                            {record.expires.slice(0, 10)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display font-bold text-[14.5px] text-[#023324] pb-2 border-b border-neutral-200">
                        Nameservers, DNSSEC &amp; Status
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                        <span className="text-neutral-500 shrink-0">Nameservers</span>
                        <span className="font-mono sm:text-right break-all">
                          {record.nameservers.length > 0
                            ? record.nameservers.join(' · ')
                            : 'None published'}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                        <span className="text-neutral-500 shrink-0">DNSSEC</span>
                        <span className="font-semibold text-[#023324]">{record.dnssec}</span>
                      </div>
                      {record.abuseContact && (
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-neutral-500 shrink-0">Abuse Contact</span>
                          <span className="font-mono text-[12px] sm:text-right break-all">
                            {record.abuseContact}
                          </span>
                        </div>
                      )}
                      <div>
                        <div className="text-neutral-500 mb-1">Registry Status Codes</div>
                        <div className="font-mono text-[11.5px] text-neutral-700 space-y-0.5 break-all">
                          {record.status.length > 0 ? (
                            record.status.map((st) => <div key={st}>{st}</div>)
                          ) : (
                            <div>ok</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Raw Live Output */}
                  <div className="px-5 sm:px-6 pb-6">
                    <div className="bg-[#0B1F18] text-emerald-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold text-[#FFC700]">
                          Live Registry Output
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyRaw}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/80 hover:text-white cursor-pointer"
                        >
                          {copiedRaw ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy Record
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre">
                        {record.rawOutput}
                      </pre>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-[17px] text-[#141414]">
                      No Owner Record Found — {record.domain} Appears Available
                    </h3>
                    <p className="text-[13.5px] text-neutral-600">
                      Register it today for {record.promoPrice} with Free Lifetime WHOIS Privacy Guard and instant Anycast DNS.
                    </p>
                  </div>
                  {onAddToCart && (
                    <button
                      type="button"
                      disabled={addedToCart}
                      onClick={() => {
                        setAddedToCart(true);
                        onAddToCart(record.domain, record.promoPrice, 'domain');
                      }}
                      className="min-h-[42px] px-5 py-2 rounded-xl bg-[#023324] hover:bg-[#044733] text-white font-bold text-[13px] shrink-0 cursor-pointer"
                    >
                      {addedToCart ? 'Added to Cart ✓' : `Add ${record.domain} to Cart`}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* WHOIS Privacy Guard & Pricing Guide */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E8F3EE] text-[#023324] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[16px] text-[#141414]">
                  Keep Personal Details Out Of Public WHOIS
                </h3>
                <p className="text-[13px] text-neutral-600 mt-1 leading-relaxed">
                  Every domain registered or transferred to HostXeon gets free lifetime WHOIS privacy protection—preventing spam, scraping, and identity leaks.
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E8F3EE] text-[#023324] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[16px] text-[#141414]">
                  Ready To Register Or Compare Prices?
                </h3>
                <p className="text-[13px] text-neutral-600 mt-1 leading-relaxed">
                  Check transparent 1st-year promo deals across 110+ extensions or move an existing domain in minutes.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('domain-pricing')}
                  className="mt-3 text-[13px] font-bold text-[#023324] inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  View Domain Pricing
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding WHOIS & EPP Status Codes Guide + WHOIS FAQs */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
          <div>
            <div className="max-w-2xl mb-7">
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                Understanding Domain EPP Status Codes
              </h2>
              <p className="text-[14.5px] text-neutral-600 mt-1.5">
                Decode the status flags returned by live RDAP and registry WHOIS responses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
              {EPP_STATUS_GUIDE.map((item) => (
                <div
                  key={item.code}
                  className="bg-[#F7F8F7] border border-neutral-200 rounded-xl p-4 lg:p-5 min-w-0"
                >
                  <div className="font-mono font-bold text-[11.5px] lg:text-[13px] text-[#023324] bg-[#E8F5EE] inline-block px-2 py-1 rounded mb-2.5 lg:mb-3 break-all">
                    {item.code}
                  </div>
                  <p className="text-[12.5px] lg:text-[13px] text-neutral-600 leading-relaxed">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-[960px] mx-auto">
            <div className="text-center mb-7">
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15]">
                WHOIS Lookup &amp; Privacy Questions
              </h2>
              <p className="text-[14px] text-neutral-600 mt-1">
                Common questions about ICANN RDAP records, privacy protection, and domain availability.
              </p>
            </div>

            <div className="space-y-3">
              {WHOIS_FAQS.map((faq, idx) => {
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
        </div>
      </section>
    </div>
  );
};
