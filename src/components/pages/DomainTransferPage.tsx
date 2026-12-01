import React, { useState } from 'react';
import {
  RefreshCw,
  Check,
  ShieldCheck,
  Lock,
  ArrowRight,
  Clock,
  Search,
  Plus,
  Minus,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { PageId } from '../../types/navigation';
import {
  TLD_CATALOG,
  parseDomainQuery,
  tldToSlug,
} from '../../data/domainsData';
import { fetchRealWhois } from '../../utils/whoisLookup';

interface DomainTransferPageProps {
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon',
    meta?: {
      renewalNumeric?: number;
      actionType?: 'register' | 'transfer';
      eppCode?: string;
    }
  ) => void;
  onNavigate: (page: PageId, extra?: string) => void;
}

const TRANSFER_ROWS = TLD_CATALOG.filter((t) =>
  [
    '.com',
    '.net',
    '.org',
    '.io',
    '.ai',
    '.co',
    '.dev',
    '.app',
    '.co.uk',
    '.uk',
    '.pk',
    '.in',
    '.ae',
    '.us',
    '.ca',
    '.de',
    '.eu',
    '.store',
    '.shop',
    '.xyz',
  ].includes(t.tld)
);

const TRANSFER_STEPS = [
  {
    step: '01',
    title: 'Unlock Your Domain',
    desc: 'Sign in to your current registrar and disable the Registrar Lock (Transfer Lock) on the domain.',
  },
  {
    step: '02',
    title: 'Disable WHOIS Privacy Briefly',
    desc: 'Some registries require your admin email to be temporarily visible during transfer confirmation.',
  },
  {
    step: '03',
    title: 'Copy Your Auth / EPP Code',
    desc: 'Generate your domain authorization key from your current registrar security settings.',
  },
  {
    step: '04',
    title: 'Submit & Approve Transfer',
    desc: 'Submit your domain and auth code above—existing DNS stays live with zero website downtime.',
  },
];

const TRANSFER_FAQS = [
  {
    q: 'Will My Website Or Email Go Offline During The Transfer?',
    a: 'No. HostXeon preserves your active nameservers and imports existing A, MX, and TXT DNS records automatically—ensuring zero downtime while ownership moves between registrars.',
  },
  {
    q: 'When Is My Authorization / EPP Code Verified?',
    a: 'We inspect your domain registrar lock live right away so you never pay for a locked domain. Final EPP code confirmation happens automatically via our registry API as soon as you submit checkout.',
  },
  {
    q: 'Do I Lose Paid Registration Time Remaining On My Domain?',
    a: 'Never. Every remaining month stays intact and +1 full year (12 extra months) is appended onto your existing expiration date upon completion.',
  },
  {
    q: 'Why Would A Domain Transfer Be Ineligible?',
    a: 'ICANN rules place a standard 60-day transfer lock on brand-new registrations or domains whose registrant contact changed within the past 60 days. Unlocking the domain first resolves most blocks.',
  },
];

interface TransferCheckResult {
  name: string;
  price: string;
  renewalNumeric: number;
  registered: boolean;
  registrar: string | null;
  expires: string | null;
  isLocked: boolean;
  eppProvided: string;
  statusNote: string;
}

export const DomainTransferPage: React.FC<DomainTransferPageProps> = ({
  onAddToCart,
  onNavigate,
}) => {
  const [transferMode, setTransferMode] = useState<'single' | 'bulk'>('single');
  const [domainInput, setDomainInput] = useState('');
  const [eppCode, setEppCode] = useState('');
  const [checking, setChecking] = useState(false);
  const [checkedDomains, setCheckedDomains] = useState<TransferCheckResult[] | null>(
    null
  );
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleCheckTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawLines =
      transferMode === 'bulk'
        ? domainInput
            .split(/[\n,]+/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [domainInput.trim()];

    if (rawLines.length === 0 || !rawLines[0]) return;

    setChecking(true);

    const evaluated = await Promise.all(
      rawLines.slice(0, 6).map(async (line) => {
        const parsed = parseDomainQuery(line);
        const finalName = parsed.exactDomain;
        const extMatch = TLD_CATALOG.find((t) => finalName.endsWith(t.tld));
        const renewalNum =
          parseFloat((extMatch?.renewal ?? '$19.99').replace(/[^0-9.]/g, '')) || 19.99;

        try {
          const whois = await fetchRealWhois(finalName);
          const locked = whois.status.some((st) =>
            st.toLowerCase().includes('transferprohibited')
          );

          return {
            name: finalName,
            price: extMatch ? `${extMatch.transfer}/yr` : '$9.99/yr',
            renewalNumeric: renewalNum,
            registered: whois.registered,
            registrar: whois.registrar,
            expires: whois.expires ? whois.expires.slice(0, 10) : null,
            isLocked: locked,
            eppProvided: eppCode.trim(),
            statusNote: !whois.registered
              ? 'Not Registered Yet — Register New Instead'
              : locked
              ? 'Transfer Lock Active (Unlock At Current Registrar First)'
              : 'Registered & Eligible for Transfer',
          };
        } catch {
          return {
            name: finalName,
            price: extMatch ? `${extMatch.transfer}/yr` : '$9.99/yr',
            renewalNumeric: renewalNum,
            registered: true,
            registrar: null,
            expires: null,
            isLocked: false,
            eppProvided: eppCode.trim(),
            statusNote: 'Ready for Transfer — Auth Code Queued for Checkout',
          };
        }
      })
    );

    setCheckedDomains(evaluated);
    setChecking(false);
  };

  return (
    <div className="w-full bg-white">
      {/* Namecheap-Style Centered Domain Transfer Hero */}
      <section
        className="w-full border-b border-neutral-200 py-12 sm:py-16"
        style={{
          background: 'linear-gradient(180deg, #F0F6F3 0%, #FFFFFF 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>Live Domain Transfer</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">+1 Year Extension Included</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Free WHOIS Privacy</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-4 text-balance">
              Transfer Your Domains To HostXeon
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] leading-relaxed mb-6">
              We verify registration and Registrar Lock status live before checkout—so you move with zero DNS downtime and +1 full year added.
            </p>

            {/* Single vs Bulk Mode Switcher */}
            <div className="inline-flex flex-wrap items-center justify-center max-w-full p-1 bg-white border border-neutral-200 rounded-xl shadow-2xs gap-1">
              <button
                type="button"
                onClick={() => {
                  setTransferMode('single');
                  setCheckedDomains(null);
                }}
                className={`min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                  transferMode === 'single'
                    ? 'bg-[#023324] text-white'
                    : 'text-neutral-600 hover:text-[#141414]'
                }`}
              >
                Single Domain Transfer
              </button>
              <button
                type="button"
                onClick={() => {
                  setTransferMode('bulk');
                  setCheckedDomains(null);
                }}
                className={`min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                  transferMode === 'bulk'
                    ? 'bg-[#023324] text-white'
                    : 'text-neutral-600 hover:text-[#141414]'
                }`}
              >
                Bulk Transfer (Up to 6)
              </button>
            </div>
          </div>

          {/* Interactive Pre-Flight Transfer Verification Box */}
          <div className="max-w-3xl mx-auto bg-white border-2 border-[#023324] rounded-2xl p-5 sm:p-7 shadow-lg">
            <form onSubmit={handleCheckTransfer} className="space-y-4">
              {transferMode === 'single' ? (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-7">
                    <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                      Domain Name to Transfer *
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        placeholder="e.g. mycompany.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 text-[16px] sm:text-[14.5px] focus:outline-none focus:border-[#023324]"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                      Authorization / EPP Code (Optional To Pre-Check)
                    </label>
                    <input
                      type="text"
                      value={eppCode}
                      onChange={(e) => setEppCode(e.target.value)}
                      placeholder="Auth/EPP key"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-[16px] sm:text-[14.5px] focus:outline-none focus:border-[#023324]"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                    Enter Domains (One Per Line or Comma-Separated)
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={domainInput}
                    onChange={(e) => setDomainInput(e.target.value)}
                    placeholder={'mycompany.com\nmycompany.io\nmybrand.co'}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-[16px] sm:text-[14.5px] focus:outline-none focus:border-[#023324]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={checking}
                className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] disabled:opacity-75 text-[#141414] font-extrabold text-[14.5px] py-3 px-6 rounded-xl cursor-pointer transition-colors inline-flex items-center justify-center gap-2"
              >
                {checking && <Loader2 className="w-4 h-4 animate-spin" />}
                {checking
                  ? 'Verifying Registry & Lock Status...'
                  : 'Check Transfer Eligibility'}
              </button>
            </form>

            {/* Live Pre-Flight Transfer Result Rows */}
            {checkedDomains && (
              <div className="mt-5 pt-5 border-t border-neutral-200 divide-y divide-neutral-100">
                {checkedDomains.map((item) => {
                  const isAdded = !!addedMap[item.name];
                  return (
                    <div
                      key={item.name}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-[16px] text-[#141414]">
                            {item.name}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded inline-flex items-center gap-1 ${
                              !item.registered
                                ? 'bg-blue-50 text-blue-700'
                                : item.isLocked
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-[#E8F5EE] text-[#00A859]'
                            }`}
                          >
                            {item.isLocked && <AlertTriangle className="w-3 h-3" />}
                            {item.statusNote}
                          </span>
                        </div>
                        <div className="text-[12px] text-neutral-500">
                          {item.registered ? (
                            <>
                              {item.registrar ? `Current Registrar: ${item.registrar}` : 'Active Domain'}
                              {item.expires ? ` · Expires ${item.expires}` : ''}
                              {item.eppProvided
                                ? ' · Auth/EPP queued for checkout verification'
                                : ' · Enter EPP code at checkout or unlock first'}
                            </>
                          ) : (
                            'This domain is unregistered—click Register to claim it instead.'
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-display font-extrabold text-[16px] text-[#141414] tabular-nums">
                          {item.price}
                        </span>
                        {!item.registered ? (
                          <button
                            type="button"
                            onClick={() => onNavigate('domains', item.name)}
                            className="min-h-[44px] px-4 py-2 rounded-lg text-[13px] font-bold bg-[#023324] text-white cursor-pointer"
                          >
                            Register New
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isAdded}
                            onClick={() => {
                              setAddedMap((prev) => ({ ...prev, [item.name]: true }));
                              onAddToCart(
                                `Domain Transfer: ${item.name}`,
                                item.price,
                                'domain',
                                {
                                  renewalNumeric: item.renewalNumeric,
                                  actionType: 'transfer',
                                  eppCode: item.eppProvided || undefined,
                                }
                              );
                            }}
                            className={`min-h-[44px] px-4 py-2 rounded-lg text-[13px] font-bold cursor-pointer whitespace-nowrap ${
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
                              'Add Transfer to Cart'
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-[13.5px] font-semibold text-[#023324]">
            <button
              type="button"
              onClick={() => onNavigate('whois')}
              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              Verify Registrar Lock via WHOIS
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('domain-pricing')}
              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              Compare All {TLD_CATALOG.length} Transfer Prices
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4-Step Guide + Namecheap-Style Transfer Pricing Table */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
          <div>
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414] leading-[1.15] mb-2">
              How Domain Transfers Work In 4 Simple Steps
            </h2>
            <p className="text-[14.5px] text-neutral-600 mb-8">
              Prepare your domain at your current registrar in under 2 minutes before initiating transfer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 lg:gap-5">
              {TRANSFER_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-neutral-200 rounded-xl p-4 lg:p-6 min-w-0"
                >
                  <div className="font-display font-extrabold text-[17px] lg:text-[18px] text-[#023324] tabular-nums mb-1.5 lg:mb-2">
                    {item.step}.
                  </div>
                  <h3 className="font-display font-bold text-[14.5px] lg:text-[15px] text-[#141414] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transfer Pricing Comparison Table */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
              <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] text-[#141414] leading-[1.15]">
                Popular Domain Transfer Pricing
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('domain-pricing')}
                className="text-[13px] font-bold text-[#023324] hover:underline cursor-pointer"
              >
                See All {TLD_CATALOG.length} Extensions →
              </button>
            </div>
            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#023324] text-white text-[13px] font-bold">
                      <th className="py-3.5 px-6">Extension</th>
                      <th className="py-3.5 px-5">Transfer Price</th>
                      <th className="py-3.5 px-5">Renewal Extension</th>
                      <th className="py-3.5 px-5">WHOIS Privacy</th>
                      <th className="py-3.5 px-6 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-[13.5px]">
                    {TRANSFER_ROWS.map((row) => (
                      <tr key={row.tld} className="hover:bg-[#FAFBFB]">
                        <td className="py-3.5 px-6">
                          <button
                            type="button"
                            onClick={() => onNavigate('tld-landing', tldToSlug(row.tld))}
                            className="font-display font-extrabold text-[17px] text-[#023324] hover:underline cursor-pointer"
                          >
                            {row.tld}
                          </button>
                          <span className="ml-2 text-[12px] text-neutral-500">{row.tag}</span>
                        </td>
                        <td className="py-3.5 px-5 font-extrabold text-[#141414] tabular-nums">
                          {row.transfer}/yr
                        </td>
                        <td className="py-3.5 px-5 text-neutral-600">
                          {row.tld === '.co.uk' || row.tld === '.uk'
                            ? 'Free IPS Tag Move'
                            : '+1 Full Year Added'}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-[#00A859]">
                          FREE Forever
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setTransferMode('single');
                              setDomainInput(`example${row.tld}`);
                              window.scrollTo({ top: 120, behavior: 'smooth' });
                            }}
                            className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[12.5px] cursor-pointer whitespace-nowrap"
                          >
                            Transfer {row.tld}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Transfer Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: RefreshCw,
                title: 'Zero DNS Downtime',
                desc: 'We import your existing A, MX, and TXT records automatically so websites and email stay online.',
              },
              {
                icon: Clock,
                title: 'Keep Remaining Time + Add 1 Year',
                desc: 'You never lose months paid at your previous registrar—12 extra months are appended.',
              },
              {
                icon: Lock,
                title: 'Free Privacy & Registrar Lock',
                desc: 'Automatic WHOIS protection and 2FA account security activate immediately after transfer.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border border-neutral-200 rounded-xl p-5 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[14.5px] text-[#141414] mb-1">
                      {card.title}
                    </h3>
                    <p className="text-[12.5px] text-neutral-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-Transfer Readiness Checklist & Transfer FAQs */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-[#023324] text-white rounded-2xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#FFC700] mb-2">
                <ShieldCheck className="w-4 h-4" />
                Pre-Transfer Readiness Checklist
              </div>
              <h2 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight mb-3">
                Confirm These 4 Items Before Moving
              </h2>
              <p className="text-[13.5px] text-white/80 mb-5 leading-relaxed">
                Verify these quick checks at your current registrar so your transfer clears on the very first attempt.
              </p>
              <ul className="space-y-3 text-[13.5px]">
                {[
                  'Domain is older than 60 days since initial registration or last transfer',
                  'Registrar Lock / Transfer Lock toggle is switched OFF',
                  'Valid EPP / Authorization Code copied from your current registrar panel',
                  'WHOIS Privacy temporarily relaxed if required for email confirmation',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                    <span className="text-white/95">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="mb-3">
                <h2 className="font-display font-bold text-[24px] sm:text-[30px] text-[#141414] leading-[1.15]">
                  Domain Transfer Questions
                </h2>
                <p className="text-[14px] text-neutral-600 mt-1">
                  Everything you need to know about zero-downtime transfers, EPP codes, and renewal extensions.
                </p>
              </div>

              {TRANSFER_FAQS.map((faq, idx) => {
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
