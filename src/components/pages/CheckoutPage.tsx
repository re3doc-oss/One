import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Trash2,
  Check,
  Tag,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Globe,
  Server,
  Mail,
  Plus,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { CartItem, PageId } from '../../types/navigation';
import { BRAND_CONFIG } from '../../data/homepageData';
import {
  computeCartItemTotal,
  computeCartTotals,
  getPromoDiscountRate,
  inferDomainRenewalPrice,
} from '../../utils/cartMath';
import {
  WHMCS_CONFIG,
  buildWhmcsCartBridgeUrl,
  saveStoredOrder,
} from '../../data/whmcsConfig';

interface CheckoutPageProps {
  items: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateItem: (id: string, patch: Partial<CartItem>) => void;
  onRemoveItem: (id: string) => void;
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon'
  ) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
  onOpenControlPanel: () => void;
}

type CheckoutStep = 1 | 2 | 3;
type PaymentMethod = 'card' | 'paypal' | 'applepay' | 'funds';

const UPSELL_ADDONS = [
  {
    label: 'Business Email Workspace',
    desc: 'Custom @yourdomain.com inbox, 50 GB mail & calendar.',
    price: '$1.49/mo',
    category: 'addon' as const,
    badge: 'POPULAR ADD-ON',
  },
  {
    label: 'PositiveSSL Wildcard Certificate',
    desc: '256-bit HTTPS encryption with $10,000 relying party warranty.',
    price: '$5.99/yr',
    category: 'addon' as const,
    badge: 'SECURITY',
  },
  {
    label: 'FastVPN Privacy Tunnel',
    desc: 'Encrypt traffic across 5 devices with zero-log routing.',
    price: '$2.88/mo',
    category: 'addon' as const,
    badge: 'PRIVACY',
  },
  {
    label: 'Business NVMe Cloud Hosting',
    desc: '150 GB NVMe SSD, Xeon AI Builder & daily automated backups.',
    price: '$4.99/mo',
    category: 'hosting' as const,
    badge: 'BUNDLE SAVE',
  },
];

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function detectCardBrand(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('4')) return 'VISA';
  if (/^5[1-5]/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'AMEX';
  return 'Card';
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  promoCode,
  onApplyPromo,
  onUpdateItem,
  onRemoveItem,
  onAddToCart,
  onClearCart,
  onNavigate,
  onOpenControlPanel,
}) => {
  const [step, setStep] = useState<CheckoutStep>(1);
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoError, setPromoError] = useState<string | null>(null);

  // Step 2: Account & Payment Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United Kingdom');
  const [whoisSync, setWhoisSync] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Step 3: Confirmed Receipt Snapshot
  const [receipt, setReceipt] = useState<{
    orderId: string;
    date: string;
    totalPaid: number;
    methodLabel: string;
    buyerEmail: string;
    purchasedItems: CartItem[];
  } | null>(null);

  const totals = computeCartTotals(items, promoCode);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo(null);
      setPromoError(null);
      return;
    }
    const valid = getPromoDiscountRate(cleaned);
    if (!valid) {
      setPromoError('Invalid code. Try XEON20 (20% off), HOST10 (10% off), or XEONFIRST ($2 off).');
      return;
    }
    setPromoError(null);
    onApplyPromo(cleaned);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setPaymentError('Please complete all required billing & registrant fields.');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setPaymentError('Please enter valid card details (at least 12 digits, expiry, and CVC).');
        return;
      }
    }
    setPaymentError(null);

    const methodMap: Record<PaymentMethod, string> = {
      card: `${detectCardBrand(cardNumber)} ending in ${cardNumber.replace(/\D/g, '').slice(-4) || '4242'}`,
      paypal: 'PayPal Express Checkout',
      applepay: 'Apple Pay',
      funds: 'HostXeon Account Funds',
    };

    const orderId = `HX-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const dateFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const purchasedItems = [...items];

    saveStoredOrder({
      orderId,
      date: dateFormatted,
      totalPaid: totals.totalDue,
      methodLabel: methodMap[paymentMethod],
      buyerEmail: email.trim(),
      items: purchasedItems,
    });

    setReceipt({
      orderId,
      date: dateFormatted,
      totalPaid: totals.totalDue,
      methodLabel: methodMap[paymentMethod],
      buyerEmail: email.trim(),
      purchasedItems,
    });
    onClearCart();
    onApplyPromo(null);
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showMobileBar = step !== 3 && items.length > 0;

  return (
    <div
      className={`w-full bg-[#F7F8F7] min-h-[75vh] pt-10 sm:pt-14 ${
        showMobileBar ? 'pb-28 lg:pb-14' : 'pb-10 sm:pb-14'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Namecheap-Style Top Progress Header */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 mb-7 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-bold text-[#023324] mb-1">
                <Lock className="w-3.5 h-3.5 text-[#00A859]" />
                <span>256-Bit Encrypted Checkout · {BRAND_CONFIG.name}</span>
              </div>
              <h1 className="font-display font-extrabold text-[22px] sm:text-[28px] lg:text-[32px] text-[#141414] leading-tight">
                {step === 1 && 'Shopping Cart & Product Configuration'}
                {step === 2 && 'Account, Registrant & Payment'}
                {step === 3 && 'Order Confirmed & Services Provisioned'}
              </h1>
            </div>

            {/* 3-Step Indicator */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1">
              {[
                { num: 1 as const, label: '1. Cart Review' },
                { num: 2 as const, label: '2. Billing & Pay' },
                { num: 3 as const, label: '3. Receipt' },
              ].map((s) => {
                const active = step === s.num;
                const done = step > s.num;
                return (
                  <div
                    key={s.num}
                    className={`px-3.5 py-2 rounded-lg text-[12.5px] font-bold whitespace-nowrap flex items-center gap-1.5 border ${
                      active
                        ? 'bg-[#023324] text-white border-[#023324]'
                        : done
                        ? 'bg-[#E8F5EE] text-[#023324] border-[#BBE5CD]'
                        : 'bg-[#F7F8F7] text-neutral-500 border-neutral-200'
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5 text-[#00A859]" />}
                    <span>{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty Cart State (only if not on Step 3 Receipt) */}
        {step !== 3 && items.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#F0F7F4] text-[#023324] flex items-center justify-center mx-auto mb-4">
              <Globe className="w-7 h-7" />
            </div>
            <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-[#141414] mb-2">
              Your Shopping Cart Is Empty
            </h2>
            <p className="text-[14.5px] text-neutral-600 mb-7 max-w-md mx-auto">
              Search for a domain name, choose a cloud hosting tier, or deploy a dedicated NVMe VPS to start your order.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('domains')}
                className="min-h-[46px] w-full sm:w-auto bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-6 py-3 rounded-xl cursor-pointer"
              >
                Search Domain Names
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hosting')}
                className="min-h-[46px] w-full sm:w-auto bg-[#023324] hover:bg-[#044733] text-white font-bold text-[14px] px-6 py-3 rounded-xl cursor-pointer"
              >
                Explore Cloud Hosting
              </button>
            </div>
          </div>
        ) : step === 3 && receipt ? (
          /* STEP 3: Order Confirmation Receipt */
          <div className="max-w-3xl mx-auto bg-white border border-neutral-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#00A859] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[12px] font-bold text-[#00A859] uppercase tracking-wider">
                    Payment Verified &amp; Active
                  </div>
                  <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#141414]">
                    Order #{receipt.orderId}
                  </h2>
                  <p className="text-[13.5px] text-neutral-600 mt-0.5">
                    Receipt emailed to <span className="font-semibold text-[#141414]">{receipt.buyerEmail}</span> · {receipt.date}
                  </p>
                </div>
              </div>
              <div className="bg-[#F7F8F7] border border-neutral-200 rounded-xl px-4 py-3 text-left sm:text-right">
                <div className="text-[11.5px] text-neutral-500">Total Paid ({receipt.methodLabel})</div>
                <div className="font-display font-extrabold text-[22px] text-[#023324] tabular-nums">
                  ${receipt.totalPaid.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-bold text-[15px] text-[#141414]">
                Provisioned Services &amp; Domains
              </h3>
              <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl overflow-hidden">
                {receipt.purchasedItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#FAFBFB] flex flex-wrap items-center justify-between gap-3 text-[13.5px]"
                  >
                    <div>
                      <div className="font-bold text-[#141414]">{item.label}</div>
                      <div className="text-[12px] text-neutral-500 mt-0.5">
                        Term: {item.termCount}{' '}
                        {item.billingUnit === 'year'
                          ? item.termCount === 1
                            ? 'Year'
                            : 'Years'
                          : item.termCount === 1
                          ? 'Month'
                          : 'Months'}{' '}
                        · Auto-Renew: {item.autoRenew ? 'ON' : 'OFF'}
                        {item.category === 'domain' && item.whoisPrivacy
                          ? ' · WHOIS Privacy Guard Active'
                          : ''}
                      </div>
                    </div>
                    <span className="font-bold text-[#00A859] text-[12.5px]">
                      Active &amp; SSL Ready
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-[13.5px] font-semibold text-[#141414] cursor-pointer"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={onOpenControlPanel}
                className="min-h-[46px] px-6 py-3 rounded-xl bg-[#023324] hover:bg-[#044733] text-white text-[13.5px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Open Client Control Panel
                <ArrowRight className="w-4 h-4 text-[#FFC700]" />
              </button>
            </div>
          </div>
        ) : (
          /* STEPS 1 & 2: Namecheap-Style 2-Column Cart & Payment Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* LEFT 8 COLUMNS */}
            <div className="lg:col-span-8 space-y-6">
              {step === 1 ? (
                <>
                  {/* Cart Item Cards */}
                  <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xs divide-y divide-neutral-200">
                    {items.map((item) => {
                      const lineTotal = computeCartItemTotal(item);
                      const isDomain = item.category === 'domain';
                      const termOptions = isDomain ? [1, 2, 3, 5] : [1, 12, 24];

                      return (
                        <div key={item.id} className="p-5 sm:p-6 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-[#F0F7F4] text-[#023324] flex items-center justify-center shrink-0 mt-0.5">
                                {isDomain ? (
                                  <Globe className="w-5 h-5" />
                                ) : item.category === 'vps' || item.category === 'hosting' ? (
                                  <Server className="w-5 h-5" />
                                ) : (
                                  <Mail className="w-5 h-5" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-display font-bold text-[16px] sm:text-[17px] text-[#141414] break-words">
                                  {item.label}
                                </div>
                                <div className="text-[12.5px] text-neutral-500 mt-0.5">
                                  {isDomain
                                    ? item.actionType === 'transfer'
                                      ? 'Domain Transfer · +1 Year Extension & Privacy'
                                      : 'Domain Registration · ICANN Accredited'
                                    : item.category === 'vps'
                                    ? 'Dedicated NVMe KVM Server'
                                    : item.category === 'hosting'
                                    ? 'Managed Cloud Hosting Plan'
                                    : 'Workspace & Security Add-on'}
                                  {item.renewalNote ? ` · ${item.renewalNote}` : ''}
                                  {isDomain && item.termCount > 1
                                    ? ` · Year 1 $${(item.numericMonthly ?? 0).toFixed(2)} + Renewal $${(
                                        item.renewalNumeric ??
                                        inferDomainRenewalPrice(item.label, item.numericMonthly ?? 0)
                                      ).toFixed(2)}/yr`
                                    : ''}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                              <div className="text-left sm:text-right">
                                <div className="font-display font-extrabold text-[18px] text-[#141414] tabular-nums">
                                  ${lineTotal.toFixed(2)}
                                </div>
                                <div className="text-[11.5px] text-neutral-500 tabular-nums">
                                  ${(item.numericMonthly ?? 0).toFixed(2)} /{' '}
                                  {item.billingUnit === 'year' ? 'yr 1' : 'mo'}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.label}`}
                                className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Namecheap-Style Per-Item Term & Auto-Renew Controls */}
                          <div className="bg-[#F7F8F7] border border-neutral-200/80 rounded-xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-3">
                              <label className="text-[12px] font-semibold text-neutral-600">
                                Duration:
                              </label>
                              <select
                                value={item.termCount}
                                onChange={(e) =>
                                  onUpdateItem(item.id, {
                                    termCount: Number(e.target.value),
                                  })
                                }
                                className="bg-white border border-neutral-300 rounded-lg px-3 py-1.5 text-[16px] sm:text-[13px] font-bold text-[#141414] focus:outline-none focus:border-[#023324] cursor-pointer"
                              >
                                {termOptions.map((n) => (
                                  <option key={n} value={n}>
                                    {n}{' '}
                                    {item.billingUnit === 'year'
                                      ? n === 1
                                        ? 'Year'
                                        : 'Years'
                                      : n === 1
                                      ? 'Month'
                                      : 'Months'}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateItem(item.id, { autoRenew: !item.autoRenew })
                                }
                                className="inline-flex items-center gap-2 font-semibold text-[#141414] cursor-pointer"
                              >
                                <span
                                  className={`w-9 h-5 rounded-full transition-colors flex items-center px-0.5 ${
                                    item.autoRenew ? 'bg-[#00A859]' : 'bg-neutral-300'
                                  }`}
                                >
                                  <span
                                    className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${
                                      item.autoRenew ? 'translate-x-4' : 'translate-x-0'
                                    }`}
                                  />
                                </span>
                                <span>Auto-Renew</span>
                              </button>

                              {isDomain && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateItem(item.id, {
                                      whoisPrivacy: !item.whoisPrivacy,
                                    })
                                  }
                                  className="inline-flex items-center gap-1.5 font-semibold text-[#023324] cursor-pointer"
                                >
                                  <ShieldCheck
                                    className={`w-4 h-4 ${
                                      item.whoisPrivacy
                                        ? 'text-[#00A859]'
                                        : 'text-neutral-400'
                                    }`}
                                  />
                                  <span>
                                    Domain Privacy:{' '}
                                    {item.whoisPrivacy ? 'FREE Forever' : 'Disabled'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Optional Namecheap Domain Security Upgrades */}
                          {isDomain && (
                            <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateItem(item.id, {
                                    positiveSsl: !item.positiveSsl,
                                  })
                                }
                                className={`min-h-[36px] px-3 py-1.5 rounded-lg border font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                  item.positiveSsl
                                    ? 'bg-[#E8F5EE] border-[#00A859] text-[#023324]'
                                    : 'bg-white border-neutral-300 text-neutral-700 hover:border-[#023324]'
                                }`}
                              >
                                {item.positiveSsl ? (
                                  <Check className="w-3.5 h-3.5 text-[#00A859]" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                                <span>PositiveSSL Certificate (+$5.99/yr)</span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateItem(item.id, {
                                    premiumDns: !item.premiumDns,
                                  })
                                }
                                className={`min-h-[36px] px-3 py-1.5 rounded-lg border font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                  item.premiumDns
                                    ? 'bg-[#E8F5EE] border-[#00A859] text-[#023324]'
                                    : 'bg-white border-neutral-300 text-neutral-700 hover:border-[#023324]'
                                }`}
                              >
                                {item.premiumDns ? (
                                  <Check className="w-3.5 h-3.5 text-[#00A859]" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                                <span>Premium Anycast DNS (+$4.88/yr)</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Namecheap "Improve Your Order" Recommended Add-ons */}
                  <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div>
                        <h2 className="font-display font-bold text-[17px] text-[#141414]">
                          Improve Your Order
                        </h2>
                        <p className="text-[12.5px] text-neutral-500">
                          Recommended email, SSL, and hosting upgrades compatible with your cart
                        </p>
                      </div>
                      <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {UPSELL_ADDONS.map((addon) => {
                        const alreadyAdded = items.some((i) => i.label === addon.label);
                        return (
                          <div
                            key={addon.label}
                            className="border border-neutral-200 rounded-xl p-4 flex flex-col justify-between gap-3 bg-[#FAFBFB]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-[10.5px] font-extrabold text-[#023324] tracking-wider">
                                  {addon.badge}
                                </span>
                                <span className="text-[13px] font-extrabold text-[#141414] tabular-nums">
                                  {addon.price}
                                </span>
                              </div>
                              <div className="font-display font-bold text-[14.5px] text-[#141414]">
                                {addon.label}
                              </div>
                              <p className="text-[12px] text-neutral-500 mt-0.5 leading-snug">
                                {addon.desc}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={alreadyAdded}
                              onClick={() =>
                                onAddToCart(addon.label, addon.price, addon.category)
                              }
                              className={`min-h-[38px] w-full rounded-lg text-[12.5px] font-bold transition-colors cursor-pointer ${
                                alreadyAdded
                                  ? 'bg-[#E8F5EE] text-[#00A859] cursor-default'
                                  : 'bg-white hover:bg-[#FFC700] border border-neutral-300 text-[#141414]'
                              }`}
                            >
                              {alreadyAdded ? 'Added to Cart' : '+ Add to Order'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                /* STEP 2: Account, Registrant & Payment Form */
                <form
                  id="nc-checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-6"
                >
                  {/* Contact & Registrant Details */}
                  <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-7 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                      <h2 className="font-display font-bold text-[18px] text-[#141414]">
                        Account &amp; Billing Contact
                      </h2>
                      <span className="text-[12px] text-neutral-500">
                        ICANN Registrant Sync
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          Email Address (Receipt &amp; Login) *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          Company Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Northstar Digital Ltd"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          Country *
                        </label>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        >
                          <option>United Kingdom</option>
                          <option>United States</option>
                          <option>Canada</option>
                          <option>Pakistan</option>
                          <option>United Arab Emirates</option>
                          <option>Germany</option>
                          <option>Australia</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="71-75 Shelton Street"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="London"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#023324]"
                        />
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2.5 text-[13px] text-neutral-700 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={whoisSync}
                        onChange={(e) => setWhoisSync(e.target.checked)}
                        className="accent-[#023324] w-4 h-4"
                      />
                      <span>
                        Use these contact details for Domain WHOIS Registrant (masked by Free Privacy Guard)
                      </span>
                    </label>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-7 shadow-2xs space-y-5">
                    <h2 className="font-display font-bold text-[18px] text-[#141414] pb-3 border-b border-neutral-100">
                      Payment Method
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { id: 'card' as const, label: 'Card', icon: CreditCard },
                        { id: 'paypal' as const, label: 'PayPal', icon: Wallet },
                        { id: 'applepay' as const, label: 'Apple Pay', icon: Lock },
                        { id: 'funds' as const, label: 'Account Funds', icon: ShieldCheck },
                      ].map((m) => {
                        const Icon = m.icon;
                        const active = paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id)}
                            className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#023324] text-white border-[#023324]'
                                : 'bg-[#F7F8F7] text-[#141414] border-neutral-200 hover:bg-neutral-100'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1">
                        <div className="sm:col-span-6">
                          <label className="flex items-center justify-between text-[12px] font-semibold text-neutral-700 mb-1">
                            <span>Card Number *</span>
                            <span className="text-[#023324] font-bold">
                              {detectCardBrand(cardNumber)}
                            </span>
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            placeholder="4532 •••• •••• 4242"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] tabular-nums focus:outline-none focus:border-[#023324]"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                            Expiry (MM/YY) *
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                            placeholder="08/29"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] tabular-nums focus:outline-none focus:border-[#023324]"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-[12px] font-semibold text-neutral-700 mb-1">
                            CVC *
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardCvc}
                            onChange={(e) =>
                              setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))
                            }
                            placeholder="842"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-[16px] sm:text-[14px] tabular-nums focus:outline-none focus:border-[#023324]"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'paypal' && (
                      <div className="bg-[#F7F8F7] border border-neutral-200 rounded-xl p-4 text-[13px] text-neutral-700">
                        You will confirm payment securely via PayPal Express when submitting this order.
                      </div>
                    )}

                    {paymentMethod === 'applepay' && (
                      <div className="bg-[#F7F8F7] border border-neutral-200 rounded-xl p-4 text-[13px] text-neutral-700">
                        Apple Pay biometric authorization is ready for instant settlement.
                      </div>
                    )}

                    {paymentMethod === 'funds' && (
                      <div className="bg-[#F0F7F4] border border-[#BBE5CD] rounded-xl p-4 flex items-center justify-between text-[13px]">
                        <span className="font-semibold text-[#023324]">
                          Available HostXeon Wallet Balance
                        </span>
                        <span className="font-extrabold text-[#00A859] tabular-nums">
                          $250.00 USD
                        </span>
                      </div>
                    )}

                    {paymentError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-[13px] font-semibold">
                        {paymentError}
                      </div>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* RIGHT 4 COLUMNS: Sticky Namecheap-Style Order Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between pb-3.5 border-b border-neutral-100">
                  <h2 className="font-display font-bold text-[18px] text-[#141414]">
                    Order Summary
                  </h2>
                  <span className="text-[12px] font-bold text-[#023324] tabular-nums">
                    {items.length} {items.length === 1 ? 'Item' : 'Items'}
                  </span>
                </div>

                {/* Promo Code Input */}
                <div>
                  <form onSubmit={handlePromoSubmit} className="flex gap-2">
                    <div className="relative flex-1 min-w-0">
                      <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoError) setPromoError(null);
                        }}
                        placeholder="Promo code (XEON20)"
                        className="w-full min-h-[42px] pl-8 pr-3 py-2 rounded-xl border border-neutral-300 text-[16px] sm:text-[13px] focus:outline-none focus:border-[#023324]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="min-h-[42px] bg-[#141414] hover:bg-neutral-800 text-white font-bold text-[12.5px] px-4 rounded-xl cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                  {promoError && (
                    <p className="text-[11.5px] text-red-600 mt-1.5 font-medium">
                      {promoError}
                    </p>
                  )}
                  {totals.promoLabel && (
                    <div className="mt-2 flex items-center justify-between text-[12px] font-semibold text-[#00A859] bg-[#E8F5EE] px-3 py-1.5 rounded-lg">
                      <span>{totals.promoLabel}</span>
                      <button
                        type="button"
                        onClick={() => {
                          onApplyPromo(null);
                          setPromoInput('');
                        }}
                        className="underline text-[#023324] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Line-by-Line Totals */}
                <div className="space-y-2.5 text-[13.5px] pt-2 border-t border-neutral-100">
                  <div className="flex justify-between text-neutral-600">
                    <span>Products Subtotal</span>
                    <span className="font-semibold text-[#141414] tabular-nums">
                      ${totals.subtotal.toFixed(2)}
                    </span>
                  </div>
                  {totals.domainCount > 0 && (
                    <>
                      <div className="flex justify-between text-neutral-600">
                        <span>Domain WHOIS Privacy</span>
                        <span className="font-bold text-[#00A859]">FREE</span>
                      </div>
                      <div className="flex justify-between text-neutral-600">
                        <span>
                          ICANN Fee ({totals.icannYears} gTLD yr{totals.icannYears > 1 ? 's' : ''})
                        </span>
                        <span className="font-semibold text-[#141414] tabular-nums">
                          ${totals.icannFee.toFixed(2)}
                        </span>
                      </div>
                    </>
                  )}
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#00A859] font-semibold">
                      <span>Promo Savings</span>
                      <span className="tabular-nums">-${totals.discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-baseline justify-between">
                  <span className="font-display font-bold text-[15px] text-[#141414]">
                    Total Due Today
                  </span>
                  <span className="font-display font-extrabold text-[26px] text-[#023324] tabular-nums">
                    ${totals.totalDue.toFixed(2)}
                  </span>
                </div>

                {step === 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (WHMCS_CONFIG.integrationMode === 'whmcs_handoff') {
                        window.location.assign(buildWhmcsCartBridgeUrl(items, promoCode));
                      } else {
                        setStep(2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="min-h-[48px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14.5px] py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                  >
                    {WHMCS_CONFIG.integrationMode === 'whmcs_handoff'
                      ? 'Continue to WHMCS Billing'
                      : 'Confirm Order'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="space-y-2.5">
                    <button
                      type="submit"
                      form="nc-checkout-form"
                      className="min-h-[48px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14.5px] py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                    >
                      Pay &amp; Complete Order (${totals.totalDue.toFixed(2)})
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="min-h-[42px] w-full bg-[#F7F8F7] hover:bg-neutral-100 border border-neutral-200 text-[#141414] font-semibold text-[13px] py-2 rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Cart Review
                    </button>
                  </div>
                )}

                <div className="pt-3 border-t border-neutral-100 text-[12px] text-neutral-500 flex items-center justify-center gap-2 text-center">
                  <ShieldCheck className="w-4 h-4 text-[#00A859] shrink-0" />
                  <span>30-Day Money-Back Guarantee · Instant SSL &amp; Setup</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Sticky Mobile Bottom Checkout Bar */}
      {showMobileBar && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold text-neutral-500">
                Total ({items.length} {items.length === 1 ? 'item' : 'items'})
              </div>
              <div className="font-display font-extrabold text-[19px] text-[#023324] tabular-nums leading-tight">
                ${totals.totalDue.toFixed(2)}
              </div>
            </div>
            {step === 1 ? (
              <button
                type="button"
                onClick={() => {
                  if (WHMCS_CONFIG.integrationMode === 'whmcs_handoff') {
                    window.location.assign(buildWhmcsCartBridgeUrl(items, promoCode));
                  } else {
                    setStep(2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="min-h-[44px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13.5px] px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                Confirm Order <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="nc-checkout-form"
                className="min-h-[44px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[13.5px] px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                Pay ${totals.totalDue.toFixed(2)}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
