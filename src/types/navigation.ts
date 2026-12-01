export type PageId =
  | 'home'
  | 'hosting'
  | 'wordpress'
  | 'vps'
  | 'domains'
  | 'tld-landing'
  | 'domain-pricing'
  | 'domain-transfer'
  | 'whois'
  | 'ai-builder'
  | 'email'
  | 'support'
  | 'checkout';

export interface CartItem {
  id: string;
  label: string;
  price: string;
  numericMonthly: number;
  renewalNumeric?: number;
  billingUnit: 'year' | 'month' | 'one-time';
  termCount: number;
  autoRenew: boolean;
  whoisPrivacy?: boolean;
  premiumDns?: boolean;
  positiveSsl?: boolean;
  renewalNote?: string;
  actionType?: 'register' | 'transfer';
  eppCode?: string;
  category: 'hosting' | 'domain' | 'vps' | 'addon';
}
