import { CartItem } from '../types/navigation';
import { getTldEntry, isIcannApplicableDomain } from '../data/domainsData';

export function parseItemPrice(priceStr: string): number {
  const match = priceStr.match(/[\d.]+/);
  if (!match) return 0;
  const parsed = parseFloat(match[0]);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function inferBillingUnit(
  priceStr: string,
  category: CartItem['category']
): CartItem['billingUnit'] {
  if (category === 'domain' || priceStr.includes('/yr') || priceStr.includes('yr')) {
    return 'year';
  }
  return 'month';
}

export function inferDomainRenewalPrice(domainLabel: string, fallbackFirstYear: number): number {
  const lower = domainLabel.toLowerCase().replace(/^domain transfer:\s*/i, '');
  const parts = lower.split('.');
  if (parts.length < 2) return fallbackFirstYear;
  const ext = `.${parts.slice(1).join('.')}`;
  const entry = getTldEntry(ext) ?? getTldEntry(`.${parts[parts.length - 1]}`);
  if (entry) {
    return parseItemPrice(entry.renewal);
  }
  return fallbackFirstYear;
}

export function computeCartItemTotal(item: CartItem): number {
  const baseUnit = item.numericMonthly ?? parseItemPrice(item.price);
  const term = Math.max(1, item.termCount || 1);

  let baseTotal = baseUnit * term;

  // Accurate registrar pricing: Year 1 promo + Year 2+ standard renewal
  if (item.category === 'domain' && item.billingUnit === 'year' && term > 1) {
    const renewalUnit =
      item.renewalNumeric ?? inferDomainRenewalPrice(item.label, baseUnit);
    baseTotal = baseUnit + renewalUnit * (term - 1);
  }

  const addonYears = item.billingUnit === 'year' ? term : 1;
  const dnsAddon = item.premiumDns ? 4.88 * addonYears : 0;
  const sslAddon = item.positiveSsl ? 5.99 * addonYears : 0;

  return baseTotal + dnsAddon + sslAddon;
}

export function getPromoDiscountRate(code: string | null): {
  type: 'percent' | 'flat';
  value: number;
  label: string;
} | null {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();
  if (normalized === 'XEON20') {
    return { type: 'percent', value: 0.2, label: '20% Off (XEON20)' };
  }
  if (normalized === 'HOST10') {
    return { type: 'percent', value: 0.1, label: '10% Off (HOST10)' };
  }
  if (normalized === 'XEONFIRST') {
    return { type: 'flat', value: 2.0, label: '$2.00 Off (XEONFIRST)' };
  }
  return null;
}

export function computeCartTotals(items: CartItem[], promoCode: string | null) {
  const subtotal = items.reduce((sum, item) => sum + computeCartItemTotal(item), 0);

  let domainCount = 0;
  let icannYears = 0;

  items.forEach((item) => {
    if (item.category === 'domain' && (item.numericMonthly ?? 0) > 0) {
      domainCount += 1;
      const cleanDomain = item.label.replace(/^Domain Transfer:\s*/i, '');
      if (isIcannApplicableDomain(cleanDomain)) {
        icannYears += Math.max(1, item.termCount || 1);
      }
    }
  });

  const icannFee = Number((icannYears * 0.18).toFixed(2));

  const promo = getPromoDiscountRate(promoCode);
  let discount = 0;
  if (promo) {
    discount =
      promo.type === 'percent'
        ? subtotal * promo.value
        : Math.min(subtotal, promo.value);
  }

  const totalDue = Math.max(0, subtotal - discount + icannFee);

  return {
    subtotal,
    icannFee,
    icannYears,
    domainCount,
    discount,
    promoLabel: promo?.label ?? null,
    totalDue,
  };
}
