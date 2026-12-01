import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Trash2,
  ShoppingBag,
  Tag,
  Server,
  Globe,
  FileText,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/homepageData';
import { CartItem, PageId } from '../types/navigation';
import { BrandLogo } from './Header';
import {
  computeCartItemTotal,
  computeCartTotals,
  getPromoDiscountRate,
} from '../utils/cartMath';
import {
  WHMCS_CONFIG,
  buildWhmcsCartBridgeUrl,
  buildWhmcsClientAreaUrl,
  loadStoredOrders,
  StoredOrderRecord,
} from '../data/whmcsConfig';

/* 1. Enhanced Quick Cart Drawer + Full Namecheap Checkout Handoff */
interface CartCheckoutDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateItem: (id: string, patch: Partial<CartItem>) => void;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  open,
  items,
  promoCode,
  onApplyPromo,
  onUpdateItem,
  onClose,
  onRemoveItem,
  onClearCart,
  onNavigate,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoError, setPromoError] = useState<string | null>(null);

  React.useEffect(() => {
    setPromoInput(promoCode ?? '');
  }, [promoCode]);

  if (!open) return null;

  const totals = computeCartTotals(items, promoCode);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      onApplyPromo(null);
      setPromoError(null);
      return;
    }
    const valid = getPromoDiscountRate(code);
    if (!valid) {
      setPromoError('Invalid code. Try XEON20, HOST10, or XEONFIRST.');
      return;
    }
    setPromoError(null);
    onApplyPromo(code);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-end">
      <div className="bg-white h-full w-full max-w-md p-4 sm:p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#023324]" />
              <h3 className="font-display font-bold text-lg text-[#141414]">
                Shopping Cart ({items.length})
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    onApplyPromo(null);
                  }}
                  className="text-xs font-semibold text-neutral-500 hover:text-red-600 px-2 py-1 rounded cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-sm font-medium text-neutral-600">
                Your cart is currently empty.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('hosting');
                  }}
                  className="min-h-[42px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
                >
                  Browse Hosting Plans
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('domains');
                  }}
                  className="min-h-[42px] bg-[#F7F8F7] hover:bg-neutral-100 text-[#141414] font-semibold text-xs px-4 py-2 rounded-lg border border-neutral-200 cursor-pointer"
                >
                  Search Domains
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-5">
              {/* Cart Items with Quick Term Selector */}
              <div className="divide-y divide-neutral-100 border-t border-neutral-100">
                {items.map((item) => {
                  const isDomain = item.category === 'domain';
                  const termOptions = isDomain ? [1, 2, 3, 5] : [1, 12, 24];
                  const lineTotal = computeCartItemTotal(item);

                  return (
                    <div key={item.id} className="py-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-bold text-[#141414] break-words">
                            {item.label}
                          </div>
                          <div className="text-[11.5px] text-neutral-500 tabular-nums">
                            {item.price}
                            {isDomain && item.actionType === 'transfer' ? ' · EPP Transfer' : ''}
                            {isDomain && item.whoisPrivacy ? ' · Free WHOIS Privacy' : ''}
                            {isDomain && item.termCount > 1 && item.renewalNumeric
                              ? ` · Renews at $${item.renewalNumeric.toFixed(2)}/yr`
                              : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[13.5px] font-extrabold text-[#141414] tabular-nums">
                            ${lineTotal.toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.label}`}
                            className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11.5px]">
                        <select
                          value={item.termCount}
                          onChange={(e) =>
                            onUpdateItem(item.id, { termCount: Number(e.target.value) })
                          }
                          className="bg-[#F7F8F7] border border-neutral-200 rounded-md px-2 py-1 text-[14px] sm:text-[11.5px] font-semibold text-[#141414] cursor-pointer"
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

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateItem(item.id, { autoRenew: !item.autoRenew })
                          }
                          className="text-neutral-600 hover:text-[#023324] font-semibold cursor-pointer"
                        >
                          Auto-Renew: {item.autoRenew ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Promo Code */}
              <div>
                <form onSubmit={handleApplyPromo} className="flex gap-2">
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
                      className="w-full min-h-[42px] pl-8 pr-3 py-2 rounded-lg border border-neutral-300 text-[16px] sm:text-xs focus:outline-none focus:border-[#023324]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[42px] bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <div className="text-[11.5px] text-red-600 mt-1.5 font-medium">
                    {promoError}
                  </div>
                )}
                {totals.promoLabel && (
                  <div className="text-[11.5px] font-semibold text-[#00A859] mt-1.5">
                    {totals.promoLabel} applied
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-200 pt-4 mt-6 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span className="tabular-nums">${totals.subtotal.toFixed(2)}</span>
              </div>
              {totals.icannFee > 0 && (
                <div className="flex justify-between text-neutral-500">
                  <span>
                    ICANN Fee ({totals.icannYears} gTLD yr{totals.icannYears > 1 ? 's' : ''})
                  </span>
                  <span className="tabular-nums">${totals.icannFee.toFixed(2)}</span>
                </div>
              )}
              {totals.discount > 0 && (
                <div className="flex justify-between text-[#00A859] font-semibold">
                  <span>Promo Discount</span>
                  <span className="tabular-nums">-${totals.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#141414] pt-1">
                <span>Total Due Today</span>
                <span className="tabular-nums">${totals.totalDue.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (WHMCS_CONFIG.integrationMode === 'whmcs_handoff') {
                  window.location.assign(buildWhmcsCartBridgeUrl(items, promoCode));
                } else {
                  onNavigate('checkout');
                }
              }}
              className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-sm py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              View Cart &amp; Checkout (${totals.totalDue.toFixed(2)})
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* 2. Free Migration Request Modal */
interface MigrationModalProps {
  open: boolean;
  onClose: () => void;
}

export const MigrationModal: React.FC<MigrationModalProps> = ({ open, onClose }) => {
  const [domain, setDomain] = useState('');
  const [currentHost, setCurrentHost] = useState('');
  const [email, setEmail] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim() || !email.trim()) return;
    setSubmittedRef(`MIG-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-[#141414]">
              Request Free Zero-Downtime Migration
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Our engineers move your site, databases, and email boxes free.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              onClose();
            }}
            aria-label="Close migration modal"
            className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRef ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#00A859] mx-auto" />
            <div className="font-display font-bold text-base text-[#141414]">
              Migration Scheduled · {submittedRef}
            </div>
            <p className="text-xs text-neutral-600">
              We’ve emailed next steps to {email}. Zero downtime guaranteed.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                onClose();
              }}
              className="bg-[#023324] text-white font-semibold text-xs px-5 py-2 rounded-md cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Website Domain
              </label>
              <input
                type="text"
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="yourdomain.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Current Hosting Provider
              </label>
              <input
                type="text"
                required
                value={currentHost}
                onChange={(e) => setCurrentHost(e.target.value)}
                placeholder="e.g. cPanel, Bluehost, DigitalOcean"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-sm py-2.5 rounded-lg cursor-pointer"
            >
              Submit Migration Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* 3. Login + Client Control Panel Preview Modal */
interface ClientPanelModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const ClientPanelModal: React.FC<ClientPanelModalProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [email, setEmail] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [panelTab, setPanelTab] = useState<'services' | 'domains' | 'billing'>('domains');
  const [orders, setOrders] = useState<StoredOrderRecord[]>([]);

  React.useEffect(() => {
    if (open) {
      setOrders(loadStoredOrders());
    }
  }, [open]);

  if (!open) return null;

  const allItems = orders.flatMap((o) => o.items);
  const serviceItems = allItems.filter((i) => i.category !== 'domain');
  const domainItems = allItems.filter((i) => i.category === 'domain');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignedInUser(email.trim());
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className={`bg-white rounded-2xl w-full p-5 sm:p-6 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto ${
          signedInUser ? 'max-w-2xl' : 'max-w-md'
        }`}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-100">
          <div>
            <BrandLogo variant="dark" />
            <h3 className="font-display font-bold text-lg text-[#141414] mt-1.5">
              {signedInUser
                ? `Client Control Panel — ${signedInUser}`
                : 'Sign In To Control Panel'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close control panel"
            className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!signedInUser ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="cp-login-email"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Account Email Address
              </label>
              <input
                id="cp-login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-[16px] sm:text-sm focus:outline-none focus:border-[#023324]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Open Client Dashboard
            </button>
            {WHMCS_CONFIG.integrationMode === 'whmcs_handoff' && (
              <a
                href={buildWhmcsClientAreaUrl()}
                className="min-h-[42px] w-full bg-[#F7F8F7] hover:bg-neutral-100 border border-neutral-200 text-[#023324] font-bold text-xs py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5"
              >
                Open WHMCS Billing Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </form>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap items-center p-1 bg-neutral-100 rounded-lg max-w-full">
                {[
                  { id: 'domains', label: `Domains (${domainItems.length})` },
                  { id: 'services', label: `Hosting (${serviceItems.length})` },
                  { id: 'billing', label: `Invoices (${orders.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPanelTab(t.id as 'services' | 'domains' | 'billing')}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                      panelTab === t.id
                        ? 'bg-[#023324] text-white'
                        : 'text-neutral-600 hover:text-[#141414]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {WHMCS_CONFIG.integrationMode === 'whmcs_handoff' && (
                  <a
                    href={buildWhmcsClientAreaUrl()}
                    className="text-xs font-bold text-[#023324] inline-flex items-center gap-1 hover:underline"
                  >
                    WHMCS Portal <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSignedInUser(null)}
                  className="text-xs font-semibold text-neutral-500 hover:text-[#141414] cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            </div>

            {panelTab === 'services' && (
              <div className="space-y-3">
                {serviceItems.length === 0 ? (
                  <div className="p-5 rounded-xl bg-[#F7F8F7] border border-neutral-200 text-center space-y-3">
                    <p className="text-xs text-neutral-600">
                      No active hosting or VPS services in this session yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('hosting');
                      }}
                      className="bg-[#023324] text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Explore Hosting Plans
                    </button>
                  </div>
                ) : (
                  serviceItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#F7F8F7] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Server className="w-5 h-5 text-[#023324] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#141414]">{item.label}</div>
                          <div className="text-xs text-neutral-500">
                            {item.termCount} {item.billingUnit === 'year' ? 'Year(s)' : 'Month(s)'} · Auto-Renew:{' '}
                            {item.autoRenew ? 'ON' : 'OFF'} · Free SSL Active
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigate(item.category === 'vps' ? 'vps' : 'hosting');
                        }}
                        className="text-xs font-bold text-[#023324] inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto shrink-0"
                      >
                        Manage <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {panelTab === 'domains' && (
              <div className="space-y-3">
                {domainItems.length === 0 ? (
                  <div className="p-5 rounded-xl bg-[#F7F8F7] border border-neutral-200 text-center space-y-3">
                    <p className="text-xs text-neutral-600">
                      No registered or transferred domains in this session yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('domains');
                      }}
                      className="bg-[#FFC700] text-[#141414] font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Search Domain Names
                    </button>
                  </div>
                ) : (
                  domainItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#F7F8F7] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Globe className="w-5 h-5 text-[#023324] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#141414]">
                            {item.label.replace(/^Domain Transfer:\s*/i, '')}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {item.termCount} Year{item.termCount > 1 ? 's' : ''} · Auto-Renew:{' '}
                            {item.autoRenew ? 'ON' : 'OFF'}
                            {item.whoisPrivacy ? ' · WHOIS Privacy Protected' : ''}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigate('domains');
                        }}
                        className="text-xs font-bold text-[#023324] cursor-pointer self-start sm:self-auto shrink-0"
                      >
                        Manage DNS
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {panelTab === 'billing' && (
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <div className="p-5 rounded-xl bg-[#F7F8F7] border border-neutral-200 text-center text-xs text-neutral-600">
                    No invoices generated yet. Paid orders will appear here automatically.
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.orderId}
                      className="p-4 rounded-xl bg-[#F7F8F7] border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-5 h-5 text-[#023324] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#141414]">
                            Invoice #{ord.orderId}
                          </div>
                          <div className="text-xs text-neutral-500 tabular-nums">
                            ${ord.totalPaid.toFixed(2)} · {ord.methodLabel} · {ord.date}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#00A859] self-start sm:self-auto shrink-0">
                        Paid
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
