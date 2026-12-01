import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { BRAND_CONFIG } from '../../data/homepageData';

interface SupportCompanyPageProps {
  onOpenMigration: () => void;
}

const KB_ARTICLES = [
  {
    category: 'Domains & DNS',
    title: 'How to point your domain nameservers to HostXeon',
    summary:
      'Update your domain registrar nameservers to ns1.hostxeon.com and ns2.hostxeon.com. Propagation completes globally within 15–60 minutes with automatic free SSL issuance.',
  },
  {
    category: 'WordPress',
    title: 'Migrating an existing WordPress site with zero downtime',
    summary:
      'Submit a free migration ticket or use our 1-click importer. We clone wp-content and your SQL database onto a temporary staging preview so you can verify everything before DNS cutover.',
  },
  {
    category: 'VPS & Cloud',
    title: 'Connecting to your Linux Cloud VPS via SSH key',
    summary:
      'Add your public Ed25519 or RSA key during VPS configuration or via the dashboard console, then connect directly using ssh root@your-server-ip.',
  },
  {
    category: 'Email & Security',
    title: 'Configuring SPF, DKIM, and DMARC for high inbox deliverability',
    summary:
      'Every HostXeon domain using our Anycast DNS automatically provisions verified SPF and DKIM TXT records when you activate Business Email.',
  },
];

export const SupportCompanyPage: React.FC<SupportCompanyPageProps> = ({
  onOpenMigration,
}) => {
  const [kbQuery, setKbQuery] = useState('');
  const [openKbIndex, setOpenKbIndex] = useState<number | null>(0);
  const [ticketName, setTicketName] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketTopic, setTicketTopic] = useState('Technical Support');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const filteredArticles = KB_ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(kbQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(kbQuery.toLowerCase()) ||
      a.summary.toLowerCase().includes(kbQuery.toLowerCase())
  );

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName.trim() || !ticketEmail.trim() || !ticketMessage.trim()) return;
    const generated = `HX-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generated);
    setTicketName('');
    setTicketEmail('');
    setTicketMessage('');
  };

  return (
    <div className="w-full bg-white">
      {/* Clean Editorial Help Center Hero & KB Search */}
      <section className="w-full bg-white border-b border-neutral-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>24/7 Expert Support</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">{BRAND_CONFIG.legalEntity}</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Under 12m Avg. Reply</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-4 text-balance">
              Knowledge Base, Migration &amp; Engineering Support
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[16.5px] max-w-2xl mb-7 leading-relaxed">
              Search technical documentation, request a zero-downtime migration, or
              contact our round-the-clock engineering team directly.
            </p>

            <div className="max-w-xl flex items-center bg-[#F7F8F7] rounded-xl p-1.5 border border-neutral-300 focus-within:border-[#023324] shadow-2xs">
              <Search className="w-4 h-4 text-neutral-500 ml-3 mr-2.5 shrink-0" />
              <input
                type="text"
                value={kbQuery}
                onChange={(e) => setKbQuery(e.target.value)}
                placeholder="Search guides (e.g. DNS, WordPress, SSH, SPF)..."
                className="flex-1 bg-transparent text-[16px] sm:text-[14.5px] text-[#141414] placeholder:text-neutral-400 focus:outline-none py-2.5 min-w-0 pr-3"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#023324] text-white rounded-2xl p-6 sm:p-7 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/15">
                <span className="font-display font-bold text-[16px]">
                  Direct Engineering Channels
                </span>
                <span className="text-[12px] font-bold text-[#4ADE80]">
                  24/7/365 Desk
                </span>
              </div>

              <div className="space-y-2.5 text-[13px]">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white/6 border border-white/10 rounded-xl px-4 py-3">
                  <span className="text-white/80">Support Email</span>
                  <a
                    href={`mailto:${BRAND_CONFIG.supportEmail}`}
                    className="font-semibold text-[#FFC700] hover:underline break-all"
                  >
                    {BRAND_CONFIG.supportEmail}
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white/6 border border-white/10 rounded-xl px-4 py-3">
                  <span className="text-white/80">Phone Hotline</span>
                  <span className="font-semibold tabular-nums">{BRAND_CONFIG.phone}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenMigration}
                className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13.5px] py-3 rounded-lg transition-colors cursor-pointer"
              >
                Request Free Website Migration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Knowledge Base + Ticket Form */}
      <section className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Knowledge Base & About Company */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="font-display font-bold text-[20px] sm:text-[22px] text-[#141414]">
                  Knowledge Base Guides
                </h2>
                <button
                  type="button"
                  onClick={onOpenMigration}
                  className="text-[12px] font-bold text-[#023324] hover:underline cursor-pointer"
                >
                  Request Free Migration →
                </button>
              </div>

              {filteredArticles.length === 0 ? (
                <p className="text-sm text-neutral-500 py-4">
                  No matching articles found. Open a support ticket on the right and an engineer will assist immediately.
                </p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {filteredArticles.map((article, idx) => {
                    const isOpen = openKbIndex === idx;
                    return (
                      <div key={article.title} className="py-3.5 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenKbIndex(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <div>
                            <div className="text-[11px] font-bold text-[#023324]">
                              {article.category}
                            </div>
                            <div className="text-[14px] font-bold text-[#141414] mt-0.5">
                              {article.title}
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-[13px] text-neutral-600 leading-relaxed">
                            {article.summary}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* About HOSTXEON LTD */}
            <div className="bg-[#023324] text-white rounded-2xl p-5 sm:p-7 border border-emerald-400/20">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/15">
                <h2 className="font-display font-bold text-[19px] sm:text-[20px]">
                  About {BRAND_CONFIG.legalEntity}
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4ADE80]">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> All Systems Operational
                </span>
              </div>
              <p className="text-[13.5px] text-white/80 leading-relaxed mb-5">
                Established in 2015, {BRAND_CONFIG.legalEntity} ({BRAND_CONFIG.domain}) provides transparent NVMe cloud hosting, Managed WordPress, root VPS nodes, domain registration, and {BRAND_CONFIG.aiName} website generation for businesses worldwide.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[12px] text-white/85 pt-2">
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                  <span>{BRAND_CONFIG.supportEmail}</span>
                </div>
                <div className="flex items-start gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                  <span>{BRAND_CONFIG.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                  <span>71-75 Shelton St, London, UK</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Open Support Ticket Form */}
          <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7">
            <h2 className="font-display font-bold text-[20px] text-[#141414] mb-1">
              Open A Support Ticket
            </h2>
            <p className="text-[12.5px] text-neutral-500 mb-5">
              Average engineer response time: under 12 minutes, 24/7/365.
            </p>

            {ticketId ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#00A859] mx-auto" />
                <h3 className="font-display font-bold text-[17px] text-[#141414]">
                  Ticket Created: {ticketId}
                </h3>
                <p className="text-[13px] text-neutral-600 max-w-xs mx-auto">
                  Confirmation has been sent to your email. Our 24/7 support desk is reviewing your request.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="bg-[#023324] text-white font-semibold text-xs px-4 py-2 rounded-md cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketName}
                    onChange={(e) => setTicketName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Account Email
                  </label>
                  <input
                    type="email"
                    required
                    value={ticketEmail}
                    onChange={(e) => setTicketEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Department
                  </label>
                  <select
                    value={ticketTopic}
                    onChange={(e) => setTicketTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm bg-white focus:outline-none focus:border-[#023324]"
                  >
                    <option>Technical Support</option>
                    <option>Free Website Migration</option>
                    <option>Billing &amp; Renewals</option>
                    <option>Affiliate &amp; Abuse Inquiries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    How can we help?
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Describe your domain, server, or migration details..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13.5px] py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Submit Support Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
