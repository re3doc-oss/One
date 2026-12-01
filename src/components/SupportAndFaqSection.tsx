import React, { useState } from 'react';
import {
  Plus,
  Minus,
  Search,
  X,
  Send,
  MessageCircle,
  BookOpen,
  Compass,
  ArrowRightLeft,
  ArrowRight,
  Mail,
  Phone,
} from 'lucide-react';
import { FAQ_ITEMS, BRAND_CONFIG } from '../data/homepageData';

interface SupportAndFaqSectionProps {
  onScrollToSection: (id: string) => void;
}

type FaqTopic = 'All' | 'Hosting & AI' | 'Domains' | 'Billing & Security';

function getFaqTopic(question: string): Exclude<FaqTopic, 'All'> {
  const q = question.toLowerCase();
  if (q.includes('transfer') || q.includes('domain')) return 'Domains';
  if (q.includes('cost') || q.includes('secure') || q.includes('money-back') || q.includes('support')) {
    return 'Billing & Security';
  }
  return 'Hosting & AI';
}

export const SupportAndFaqSection: React.FC<SupportAndFaqSectionProps> = ({
  onScrollToSection,
}) => {
  const [openFaqQuestion, setOpenFaqQuestion] = useState<string | null>(
    FAQ_ITEMS[0]?.question ?? null
  );
  const [faqTopic, setFaqTopic] = useState<FaqTopic>('All');
  const [faqSearch, setFaqSearch] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: `Hi there! We're here 24/7. How can we help with your domain, hosting, or ${BRAND_CONFIG.aiName} website today?`,
    },
  ]);

  const openFaqWithGuide = () => {
    setFaqTopic('All');
    setFaqSearch('');
    setOpenFaqQuestion(FAQ_ITEMS[0]?.question ?? null);
    onScrollToSection('faq');
  };

  const openMigrationChat = () => {
    setChatOpen(true);
    setChatInput('I would like help migrating an existing website to HostXeon.');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      {
        sender: 'agent',
        text: 'Thanks for reaching out! One of our support engineers is reviewing your request and will reply shortly.',
      },
    ]);
    setChatInput('');
  };

  const supportRows = [
    {
      index: '01',
      title: 'Help Guides & Setup Docs',
      description:
        'Follow step-by-step instructions for DNS records, SSL activation, @yourdomain email, and billing.',
      cta: 'Browse FAQ Guides',
      icon: BookOpen,
      onClick: openFaqWithGuide,
    },
    {
      index: '02',
      title: 'Product & AI Walkthroughs',
      description:
        'Inspect interactive previews of Xeon AI site generation, Managed WordPress caching, and VPS setups.',
      cta: 'Explore Tutorials',
      icon: Compass,
      onClick: () => onScrollToSection('showcase'),
    },
    {
      index: '03',
      title: 'Free Zero-Downtime Migration',
      description:
        'Moving from cPanel or another provider? Our team transfers files, databases, and mailboxes free.',
      cta: 'Start Migration Chat',
      icon: ArrowRightLeft,
      onClick: openMigrationChat,
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* Recreated Asymmetric 12-Column Live Support & Documentation Hub */}
      <section id="support" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <p className="text-[13px] font-bold text-[#023324] mb-1.5">
              24/7 Engineering Support
            </p>
            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
              Support Whenever You Need It
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-neutral-600 mt-3 leading-relaxed">
              Reach real hosting engineers around the clock via live chat or email, or
              explore step-by-step documentation anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 Columns: Featured Dark Emerald Live Support Console */}
            <div className="lg:col-span-5 bg-[#023324] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 font-display font-bold text-[17px]">
                    <MessageCircle className="w-5 h-5 text-[#FFC700]" />
                    24/7 Live Engineering Chat
                  </span>
                  <span className="text-[11.5px] font-bold text-[#4ADE80] tabular-nums">
                    365 Days Active
                  </span>
                </div>

                <h3 className="font-display font-bold text-[22px] sm:text-[25px] leading-snug mb-3">
                  Direct Answers From Real Infrastructure Specialists
                </h3>
                <p className="text-[14px] text-white/80 leading-relaxed mb-6">
                  Skip chatbots and endless ticket queues. Get hands-on help with DNS,
                  WordPress performance, VPS SSH, or billing directly from our in-house team.
                </p>

                {/* Response SLA Metrics Strip */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/8 border border-white/12 rounded-xl p-3.5">
                    <div className="text-[11.5px] text-white/65">Live Chat Reply</div>
                    <div className="font-display font-extrabold text-[22px] text-[#FFC700] tabular-nums mt-0.5">
                      &lt; 60 sec
                    </div>
                  </div>
                  <div className="bg-white/8 border border-white/12 rounded-xl p-3.5">
                    <div className="text-[11.5px] text-white/65">Email Ticket SLA</div>
                    <div className="font-display font-extrabold text-[22px] text-[#4ADE80] tabular-nums mt-0.5">
                      &lt; 12 min
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-white/80 pt-4 border-t border-white/15">
                  <a
                    href={`mailto:${BRAND_CONFIG.supportEmail}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC700] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#FFC700]" />
                    {BRAND_CONFIG.supportEmail}
                  </a>
                  <a
                    href="tel:+18001234567"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC700] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FFC700]" />
                    {BRAND_CONFIG.phone}
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setChatOpen(true)}
                    className="flex-1 min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Start Live Chat
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChatOpen(true);
                      setChatInput('Question regarding billing or plan upgrade:');
                    }}
                    className="min-h-[46px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-[13.5px] px-4 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Message Desk
                  </button>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: 3 Distinct Editorial Self-Serve & Migration Rows */}
            <div className="lg:col-span-7 bg-[#F7F8F7] border border-neutral-200 rounded-2xl divide-y divide-neutral-200 overflow-hidden flex flex-col justify-between">
              {supportRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.index}
                    className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-colors flex-1"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 text-[#023324] flex items-center justify-center shrink-0 shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-bold text-[#023324] mb-0.5">
                          {row.index} · SELF-SERVE &amp; DESK
                        </div>
                        <h3 className="font-display font-bold text-[18px] sm:text-[19px] text-[#141414]">
                          {row.title}
                        </h3>
                        <p className="text-[13.5px] text-neutral-600 mt-1 leading-relaxed max-w-lg">
                          {row.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={row.onClick}
                      className="min-h-[44px] bg-white hover:bg-[#023324] hover:text-white text-[#141414] font-semibold text-[13px] px-4 py-2.5 rounded-xl border border-neutral-300 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto whitespace-nowrap"
                    >
                      <span>{row.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Redesigned Distinct Master-Detail Split FAQ Reader */}
      <section
        id="faq"
        className="w-full bg-[#F7F8F7] border-t border-neutral-200/80 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Top Centered / Split Intro + Topic Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-9">
            <div className="max-w-2xl">
              <p className="text-[13px] font-bold text-[#023324] mb-1.5">
                Knowledge &amp; Answers
              </p>
              <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141414] text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-auto sm:min-w-[230px]">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full min-h-[44px] pl-9 pr-4 py-2 rounded-xl bg-white border border-neutral-300 text-[16px] sm:text-[13px] text-[#141414] placeholder:text-neutral-400 focus:outline-none focus:border-[#023324]"
                />
              </div>

              <div className="flex items-center gap-1 p-1 bg-white border border-neutral-200 rounded-xl max-w-full overflow-x-auto no-scrollbar">
                {(['All', 'Hosting & AI', 'Domains', 'Billing & Security'] as const).map(
                  (topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setFaqTopic(topic)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        faqTopic === topic
                          ? 'bg-[#023324] text-white'
                          : 'text-neutral-600 hover:text-[#141414]'
                      }`}
                    >
                      {topic}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {(() => {
            const filteredFaqs = FAQ_ITEMS.filter((item) => {
              const topicMatch =
                faqTopic === 'All' || getFaqTopic(item.question) === faqTopic;
              const queryMatch =
                !faqSearch.trim() ||
                item.question.toLowerCase().includes(faqSearch.trim().toLowerCase()) ||
                item.answer.toLowerCase().includes(faqSearch.trim().toLowerCase());
              return topicMatch && queryMatch;
            });

            if (filteredFaqs.length === 0) {
              return (
                <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center space-y-3">
                  <p className="text-[14.5px] font-semibold text-neutral-700">
                    No questions matched "{faqSearch}".
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqTopic('All');
                      setFaqSearch('');
                    }}
                    className="text-[13px] font-bold text-[#023324] underline cursor-pointer"
                  >
                    Reset FAQ Filters
                  </button>
                </div>
              );
            }

            const activeFaq =
              filteredFaqs.find((f) => f.question === openFaqQuestion) ??
              filteredFaqs[0];
            const activeIndex = filteredFaqs.findIndex(
              (f) => f.question === activeFaq.question
            );
            const activeNum = String(activeIndex + 1).padStart(2, '0');

            return (
              <>
                {/* Desktop Master-Detail Interactive Q&A Reader (>= lg) */}
                <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
                  {/* Left 5 Cols: Compact Question Index */}
                  <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-2xl p-2.5 space-y-1 max-h-[520px] overflow-y-auto shadow-2xs">
                    {filteredFaqs.map((item, idx) => {
                      const selected = item.question === activeFaq.question;
                      return (
                        <button
                          key={item.question}
                          type="button"
                          onClick={() => setOpenFaqQuestion(item.question)}
                          className={`w-full text-left px-4 py-3.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#023324] text-white'
                              : 'hover:bg-[#F7F8F7] text-[#141414]'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`font-mono text-[11.5px] font-bold mt-0.5 tabular-nums shrink-0 ${
                                selected ? 'text-[#FFC700]' : 'text-neutral-400'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[13.5px] font-semibold leading-snug">
                              {item.question}
                            </span>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 ${
                              selected ? 'text-[#FFC700]' : 'text-neutral-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right 7 Cols: High-Contrast Spotlight Answer Card */}
                  <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-8 xl:p-10 flex flex-col justify-between shadow-sm">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-100">
                        <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#023324] uppercase tracking-wider">
                          <span className="font-mono bg-[#E8F5EE] text-[#023324] px-2 py-0.5 rounded tabular-nums">
                            Q{activeNum}
                          </span>
                          <span>{getFaqTopic(activeFaq.question)}</span>
                        </span>
                        <span className="text-[12px] text-neutral-400 tabular-nums">
                          {activeIndex + 1} of {filteredFaqs.length}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-[24px] xl:text-[28px] leading-[1.2] text-[#141414]">
                        {activeFaq.question}
                      </h3>

                      <p className="text-[16px] leading-[1.75] text-neutral-600">
                        {activeFaq.answer}
                      </p>
                    </div>

                    <div className="pt-8 mt-8 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const prevIdx =
                              (activeIndex - 1 + filteredFaqs.length) %
                              filteredFaqs.length;
                            setOpenFaqQuestion(filteredFaqs[prevIdx].question);
                          }}
                          className="min-h-[40px] px-4 py-2 rounded-xl bg-[#F7F8F7] hover:bg-neutral-200/70 text-[12.5px] font-bold text-[#141414] cursor-pointer transition-colors"
                        >
                          ← Previous
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextIdx = (activeIndex + 1) % filteredFaqs.length;
                            setOpenFaqQuestion(filteredFaqs[nextIdx].question);
                          }}
                          className="min-h-[40px] px-4 py-2 rounded-xl bg-[#F7F8F7] hover:bg-neutral-200/70 text-[12.5px] font-bold text-[#141414] cursor-pointer transition-colors"
                        >
                          Next Question →
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setChatOpen(true)}
                        className="min-h-[42px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13px] px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Ask Our Support Desk
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile & Tablet Clean Expandable Q&A Tiles (< lg) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
                  {filteredFaqs.map((item, idx) => {
                    const isOpen = openFaqQuestion === item.question;
                    return (
                      <div
                        key={item.question}
                        className={`rounded-2xl border bg-white transition-colors ${
                          isOpen ? 'border-[#023324] shadow-xs' : 'border-neutral-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqQuestion(isOpen ? null : item.question)
                          }
                          aria-expanded={isOpen}
                          className="w-full min-h-[56px] p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] font-bold text-[#023324] bg-[#E8F5EE] px-1.5 py-0.5 rounded mt-0.5 shrink-0 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display font-bold text-[14.5px] text-[#141414] leading-snug">
                              {item.question}
                            </span>
                          </div>
                          {isOpen ? (
                            <Minus className="w-4 h-4 text-[#023324] shrink-0" />
                          ) : (
                            <Plus className="w-4 h-4 text-neutral-500 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-[13.5px] leading-relaxed text-neutral-600">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* Interactive 24/7 Support Chat Drawer Modal (Mobile-Safe Sizing) */}
      {chatOpen && (
        <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:right-5 sm:bottom-5 z-50 sm:w-[360px] bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
          <div className="bg-[#023324] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#FFC700]" />
              <div>
                <div className="text-[13px] font-bold">{BRAND_CONFIG.name} 24/7 Support</div>
                <div className="text-[11px] text-white/75">Typical reply time: under 1 min</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
              className="p-2 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 h-60 sm:h-64 overflow-y-auto space-y-3 bg-[#F9F9F8]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[84%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#023324] text-white'
                      : 'bg-white border border-neutral-200 text-[#141414]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSendChat}
            className="p-3 border-t border-neutral-200 flex items-center gap-2 bg-white"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Write your message..."
              className="flex-1 text-[16px] sm:text-[13px] px-3 py-2 rounded-lg bg-neutral-100 focus:outline-none min-w-0"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
