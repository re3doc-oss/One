import { CartItem } from '../types/navigation';

/**
 * HostXeon WHMCS Integration Config (Plan 2 + Plan 3A Hybrid Model)
 * - In 'preview' mode: Cart & Demo Orders operate standalone in browser localStorage.
 * - In 'whmcs_handoff' mode: Selection Tray & Plan buttons redirect straight into WHMCS
 *   Single-Page Order Form (either via subdomain portalBaseUrl or same-domain /portal proxy).
 */
export const WHMCS_CONFIG = {
  integrationMode: 'preview' as 'preview' | 'whmcs_handoff',
  portalBaseUrl: 'https://portal.hostxeon.com',
  sameDomainProxyPath: '/portal',
  useSameDomainProxy: false,
  sharedCookieName: 'hx_cart_count',
  clearedCookieName: 'hx_cart_cleared',
  orderFormSlug: 'standard_cart',
  currencyCodes: {
    USD: 1,
    GBP: 2,
    EUR: 3,
    CAD: 4,
  } as Record<string, number>,
  productIds: {
    'Starter Cloud': 1,
    'Business Cloud': 2,
    'Cloud Pro & VPS': 3,
    'Managed WordPress': 4,
    'WP Starter': 4,
    'WP Growth': 5,
    'WP Scale': 6,
    'VPS-2 Starter': 7,
    'VPS-4 Pro': 8,
    'VPS-8 Scale': 9,
    'Business Email Workspace': 10,
    'PositiveSSL Wildcard Certificate': 11,
  } as Record<string, number>,
};

export function getWhmcsEndpointBase(): string {
  return WHMCS_CONFIG.useSameDomainProxy
    ? WHMCS_CONFIG.sameDomainProxyPath
    : WHMCS_CONFIG.portalBaseUrl;
}

export function buildWhmcsClientAreaUrl(): string {
  return `${getWhmcsEndpointBase()}/clientarea.php`;
}

export function buildWhmcsCartBridgeUrl(
  items: CartItem[],
  promoCode: string | null,
  currencyCode = 'USD'
): string {
  const base = getWhmcsEndpointBase();
  const currencyId = WHMCS_CONFIG.currencyCodes[currencyCode] ?? 1;

  // Single-item native WHMCS direct URL support
  if (items.length === 1) {
    const item = items[0];
    const params = new URLSearchParams();
    params.set('a', 'add');
    params.set('currency', String(currencyId));
    if (promoCode) params.set('promocode', promoCode);

    if (item.category === 'domain') {
      params.set('domain', item.actionType === 'transfer' ? 'transfer' : 'register');
      params.set('query', item.label.replace(/^Domain Transfer:\s*/i, ''));
      if (item.eppCode) params.set('epp', item.eppCode);
      return `${base}/cart.php?${params.toString()}`;
    }

    const pid = WHMCS_CONFIG.productIds[item.label] ?? 1;
    params.set('pid', String(pid));
    params.set('billingcycle', item.termCount >= 12 ? 'annually' : 'monthly');
    return `${base}/cart.php?${params.toString()}`;
  }

  // Multi-item payload via cart_bridge.php (drops all domains & PIDs into $_SESSION['cart'])
  const bridgeParams = new URLSearchParams();
  bridgeParams.set('currency', String(currencyId));
  if (promoCode) bridgeParams.set('promocode', promoCode);

  items.forEach((item) => {
    if (item.category === 'domain') {
      const cleanDomain = item.label.replace(/^Domain Transfer:\s*/i, '');
      if (item.actionType === 'transfer') {
        bridgeParams.append('transfers[]', cleanDomain);
        if (item.eppCode) bridgeParams.append('epps[]', item.eppCode);
      } else {
        bridgeParams.append('domains[]', cleanDomain);
        bridgeParams.append('regperiods[]', String(item.termCount || 1));
      }
    } else {
      const pid = WHMCS_CONFIG.productIds[item.label] ?? 1;
      bridgeParams.append('pids[]', String(pid));
    }
  });

  return `${base}/cart_bridge.php?${bridgeParams.toString()}`;
}

export function readCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function clearWhmcsClearedFlag(): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${WHMCS_CONFIG.clearedCookieName}=; Max-Age=0; path=/`;
}

export interface StoredOrderRecord {
  orderId: string;
  date: string;
  totalPaid: number;
  methodLabel: string;
  buyerEmail: string;
  items: CartItem[];
}

const ORDERS_STORAGE_KEY = 'hostxeon_orders_v1';

export function loadStoredOrders(): StoredOrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredOrder(order: StoredOrderRecord): void {
  try {
    const current = loadStoredOrders();
    const updated = [order, ...current].slice(0, 20);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
}
