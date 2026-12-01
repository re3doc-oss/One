import React from 'react';
import { Mail, ShieldCheck, TrendingUp, Check, Lock, ArrowRight } from 'lucide-react';

interface EmailSecurityPageProps {
  onAddToCart: (label: string, price: string, category?: 'hosting' | 'domain' | 'vps' | 'addon') => void;
}

const EMAIL_PLANS = [
  {
    name: 'Starter Email',
    price: '$1.49',
    unit: '/ mailbox / mo',
    desc: 'Custom @yourdomain.com address with clean webmail and mobile sync.',
    features: [
      '10 GB Inbox Storage',
      'Custom Domain Email Address',
      'IMAP / POP3 / SMTP Sync',
      'Built-In Spam & Virus Filtering',
    ],
  },
  {
    name: 'Business Workspace',
    price: '$3.49',
    unit: '/ mailbox / mo',
    featured: true,
    badge: 'TEAM PICK',
    desc: 'Shared team calendars, cloud drive storage, and advanced phishing protection.',
    features: [
      '50 GB Inbox + 100 GB Cloud Drive',
      'Shared Team Calendars & Contacts',
      'DKIM, SPF & DMARC Auto-Setup',
      'Priority Email Delivery Routing',
    ],
  },
  {
    name: 'Security & SEO Suite',
    price: '$4.99',
    unit: '/ domain / mo',
    desc: 'Automated Wildcard SSL, daily malware shield, and technical SEO scanner.',
    features: [
      'Wildcard SSL Certificate',
      'Daily Automated Malware Scan',
      'Automated XML Sitemaps & Meta Audit',
      'DDoS Mitigation & Firewall Rules',
    ],
  },
];

export const EmailSecurityPage: React.FC<EmailSecurityPageProps> = ({
  onAddToCart,
}) => {
  return (
    <div className="w-full bg-white">
      {/* Bright Editorial Email & Security Split Hero */}
      <section
        className="w-full py-12 sm:py-16 lg:py-20 border-b border-neutral-200"
        style={{
          background:
            'linear-gradient(135deg, #FFFFFF 0%, #F4F8F6 60%, #FFFDF5 100%)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#023324] mb-3">
              <span>Business Email, Security &amp; SEO</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">DKIM + SPF + DMARC</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-600">Wildcard SSL</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] text-[#141414] mb-5 text-balance">
              Professional Domain Email &amp; Complete Site Protection
            </h1>

            <p className="text-neutral-600 text-[15px] sm:text-[17px] max-w-2xl leading-relaxed mb-7 sm:mb-8">
              Build client trust with custom @yourcompany.com inboxes, shared
              calendars, Wildcard SSL encryption, and automated SEO monitoring.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('email-plans')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#023324] hover:bg-[#044733] text-white font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Compare Email &amp; Security Plans
                <ArrowRight className="w-4 h-4 text-[#FFC700]" />
              </button>
              <button
                type="button"
                onClick={() => onAddToCart('Business Workspace', '$3.49/ mailbox / mo', 'addon')}
                className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Add Business Workspace ($3.49/mo)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 shadow-lg space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-neutral-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#023324] text-[#FFC700] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-[14.5px] text-[#141414]">
                      alex@yourcompany.com
                    </div>
                    <div className="text-[12px] text-neutral-500">
                      50 GB Inbox · 100 GB Cloud Drive
                    </div>
                  </div>
                </div>
                <span className="text-[12px] font-bold text-[#00A859]">
                  Verified
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[12.5px]">
                <div className="bg-[#F7F8F7] border border-neutral-200/80 rounded-xl p-3.5">
                  <div className="text-neutral-500 mb-1">Email Authentication</div>
                  <div className="font-bold text-[#141414]">SPF + DKIM + DMARC</div>
                </div>
                <div className="bg-[#F7F8F7] border border-neutral-200/80 rounded-xl p-3.5">
                  <div className="text-neutral-500 mb-1">Encryption Layer</div>
                  <div className="font-bold text-[#023324]">Wildcard TLS 1.3</div>
                </div>
              </div>

              <div className="bg-[#023324] text-white rounded-xl p-4 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="text-white/85">Proactive Malware Shield &amp; SEO Audit</span>
                <span className="font-bold text-[#FFC700] shrink-0">Active 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="email-plans" className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5 items-stretch">
            {EMAIL_PLANS.map((plan) => (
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
                    <h2 className="font-display font-bold text-[18px] sm:text-[19px] lg:text-[20px]">
                      {plan.name}
                    </h2>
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
                        {plan.unit}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[12.5px] leading-snug">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#FFC700]' : 'text-[#00A859]'
                          }`}
                          strokeWidth={2.5}
                        />
                        <span className={plan.featured ? 'text-white/90' : 'text-neutral-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(plan.name, `${plan.price}${plan.unit}`, 'addon')}
                  className={`w-full min-h-[40px] sm:min-h-[42px] py-2.5 px-3.5 rounded-lg text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    plan.featured
                      ? 'bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414]'
                      : 'bg-[#023324] hover:bg-[#044733] text-white'
                  }`}
                >
                  Add {plan.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5 mt-10 sm:mt-12">
            {[
              {
                icon: Mail,
                title: 'Zero-Ad Branded Mail',
                desc: 'Full IMAP/SMTP compatibility with Apple Mail, Outlook, Gmail apps, and clean webmail.',
              },
              {
                icon: Lock,
                title: 'Automated SSL & WAF',
                desc: 'Continuous TLS certificate renewal paired with Layer-7 DDoS and malware blocking.',
              },
              {
                icon: TrendingUp,
                title: 'SEO Visibility Tools',
                desc: 'Track Core Web Vitals, crawlability, and meta tags directly from your dashboard.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-neutral-200 rounded-xl p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-[15px] text-[#141414] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-12 bg-white text-center">
        <div className="max-w-xl mx-auto px-4 inline-flex items-center justify-center gap-2 text-[13px] text-neutral-600">
          <ShieldCheck className="w-4 h-4 text-[#00A859]" />
          <span>UK GDPR &amp; ISO-grade data protection standard on all workspace plans.</span>
        </div>
      </section>
    </div>
  );
};
