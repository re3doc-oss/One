import { PageId } from '../types/navigation';

export const BRAND_CONFIG = {
  name: 'HostXeon',
  domain: 'hostxeon.com',
  legalEntity: 'HOSTXEON LTD',
  aiName: 'Xeon AI',
  supportEmail: 'support@hostxeon.com',
  infoEmail: 'info@hostxeon.com',
  phone: '+1 (800) 123-4567',
  address: '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, UK',
  year: '2026',
  campaignBadgeTop: 'FLASH SALE',
  campaignBadgeSub: '-80%',
};

export interface NavDropdownItem {
  label: string;
  description: string;
  badge?: string;
  pageTarget: PageId;
  sectionTarget?: string;
}

export interface MainNavItem {
  id: string;
  label: string;
  badge?: string;
  pageTarget: PageId;
  items?: NavDropdownItem[];
}

export const MAIN_NAV_ITEMS: MainNavItem[] = [
  {
    id: 'domains',
    label: 'Domains',
    pageTarget: 'domains',
    items: [
      {
        label: 'Domain Name Search',
        description: 'Search .com, .io, .ai, .pk & 110+ extensions with free lifetime privacy.',
        pageTarget: 'domains',
      },
      {
        label: 'Domain Pricing',
        description: 'Compare 1st-year promo rates, renewals & transfer prices across TLDs.',
        pageTarget: 'domain-pricing',
      },
      {
        label: 'Domain Transfer',
        description: 'Move existing domains with +1 year added and zero DNS downtime.',
        pageTarget: 'domain-transfer',
      },
      {
        label: 'WHOIS Domain Lookup',
        description: 'Inspect domain ownership, expiry dates, registrar lock & DNSSEC.',
        pageTarget: 'whois',
      },
    ],
  },
  {
    id: 'hosting',
    label: 'Hosting',
    pageTarget: 'hosting',
    items: [
      {
        label: 'Web Hosting',
        description: 'NVMe cloud hosting with multi-region nodes, free SSL & backups.',
        pageTarget: 'hosting',
      },
      {
        label: 'WordPress Hosting',
        description: 'Managed WordPress with Redis caching, PHP 8.3 & 1-click staging.',
        pageTarget: 'wordpress',
      },
      {
        label: 'Cloud VPS Servers',
        description: 'Dedicated AMD EPYC vCPU cores, ECC DDR5 RAM & full root SSH.',
        pageTarget: 'vps',
      },
      {
        label: 'Xeon AI Website Studio',
        description: 'Build and launch complete websites or stores from a single prompt.',
        badge: 'NEW',
        pageTarget: 'ai-builder',
      },
      {
        label: 'Zero-Downtime Migration',
        description: 'Free white-glove transfer for websites, databases, and email.',
        pageTarget: 'support',
      },
    ],
  },
  {
    id: 'email',
    label: 'Email',
    pageTarget: 'email',
    items: [
      {
        label: 'Business Email Hosting',
        description: 'Branded @yourdomain.com mailboxes with calendar and IMAP/SMTP.',
        pageTarget: 'email',
      },
      {
        label: 'SPF, DKIM & DMARC Setup',
        description: 'Automated authentication records for maximum inbox deliverability.',
        pageTarget: 'email',
      },
      {
        label: 'Workspace Bundles',
        description: 'Add multi-mailbox storage or bundle free email with hosting plans.',
        pageTarget: 'hosting',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    pageTarget: 'email',
    items: [
      {
        label: 'SSL Certificates',
        description: 'Free Wildcard SSL & TLS 1.3 encryption activated automatically.',
        pageTarget: 'email',
      },
      {
        label: 'Malware & WAF Protection',
        description: 'Continuous vulnerability scans, Imunify firewall & DDoS shield.',
        pageTarget: 'email',
      },
      {
        label: 'FastVPN & Privacy Guard',
        description: 'Encrypted network browsing plus free lifetime WHOIS protection.',
        pageTarget: 'email',
      },
      {
        label: '2FA & Registrar Lock',
        description: 'Hardware-key login defense and unauthorized transfer locking.',
        pageTarget: 'whois',
      },
    ],
  },
  {
    id: 'apps',
    label: 'Apps',
    badge: 'AI',
    pageTarget: 'ai-builder',
    items: [
      {
        label: 'Xeon AI Site Builder',
        description: 'Prompt-to-site generator with reservation & storefront blocks.',
        badge: 'NEW',
        pageTarget: 'ai-builder',
      },
      {
        label: 'SEO & Growth Tools',
        description: 'Automated XML sitemaps, schema markup & search visibility audits.',
        pageTarget: 'email',
      },
      {
        label: 'Managed Cloud Storefront',
        description: 'WooCommerce-tuned NVMe clusters with sub-second checkout.',
        pageTarget: 'wordpress',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    pageTarget: 'support',
    items: [
      {
        label: 'Help Center & Tickets',
        description: 'Knowledge Base guides, status monitoring & 24/7 engineering desk.',
        pageTarget: 'support',
      },
      {
        label: 'Frequently Asked Questions',
        description: 'Instant answers about domains, billing, SSL, and 99.9% SLA.',
        pageTarget: 'home',
        sectionTarget: 'faq',
      },
    ],
  },
];

export const DOMAIN_PROMOS = [
  { tld: '.com', price: '$7.99 / 1st yr*', note: '*with hosting plan' },
  { tld: '.io', price: '$24.99 / 1st yr*', note: '*with hosting plan' },
];

export interface ReviewItem {
  id: string;
  author: string;
  plan: string;
  category: 'hosting' | 'ai' | 'wordpress' | 'vps';
  date: string;
  text: string;
  row: 1 | 2;
}

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Rachel Bennett',
    plan: 'Xeon AI + Business',
    category: 'ai',
    date: '14 Feb 2026',
    text: 'Launched our studio site in under 20 minutes with Xeon AI. Live chat support resolved our DNS question immediately.',
    row: 1,
  },
  {
    id: 'r2',
    author: 'David Park',
    plan: 'Business Cloud · London',
    category: 'hosting',
    date: '28 Jan 2026',
    text: 'Migrated four client domains and business email inboxes to HostXeon. Smooth transition with zero downtime.',
    row: 1,
  },
  {
    id: 'r3',
    author: 'Hannah Brooks',
    plan: 'Managed WordPress',
    category: 'wordpress',
    date: '09 Dec 2025',
    text: 'The control panel is refreshingly clean compared to legacy hosts. Setting up our online store took no time at all.',
    row: 1,
  },
  {
    id: 'r4',
    author: 'Marcus Vance',
    plan: 'Cloud Pro & VPS',
    category: 'vps',
    date: '19 Nov 2025',
    text: 'Blazing-fast NVMe servers and transparent renewal pricing. Page load times dropped by half after switching.',
    row: 1,
  },
  {
    id: 'r5',
    author: 'Sofia Alvarez',
    plan: 'Xeon AI Starter',
    category: 'ai',
    date: '03 Oct 2025',
    text: 'Built-in booking reminders brought us 30% more client consultations in the first month.',
    row: 2,
  },
  {
    id: 'r6',
    author: 'Liam O’Connor',
    plan: 'Business Cloud',
    category: 'hosting',
    date: '22 Aug 2025',
    text: 'Reliable hosting partner for small agencies and solo founders with predictable renewals.',
    row: 2,
  },
  {
    id: 'r7',
    author: 'Chloe Chen',
    plan: 'Xeon AI Studio',
    category: 'ai',
    date: '15 Jun 2025',
    text: 'Xeon AI generated clean copy and a balanced color system on the very first prompt. Editing blocks is effortless.',
    row: 2,
  },
  {
    id: 'r8',
    author: 'Noah Sterling',
    plan: 'Managed WordPress',
    category: 'wordpress',
    date: '04 Apr 2025',
    text: 'Friendly, knowledgeable support engineers available even late at night whenever we push staging changes.',
    row: 2,
  },
  {
    id: 'r9',
    author: 'Elena Novak',
    plan: 'Starter Cloud',
    category: 'hosting',
    date: '18 Feb 2025',
    text: 'Great value for money and free SSL worked right out of the box.',
    row: 2,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is HostXeon?',
    answer:
      'HostXeon is an all-in-one web platform built for entrepreneurs, creators, and growing businesses. We combine domain registration, high-speed NVMe web hosting, business email, and the Xeon AI Website Builder in one intuitive dashboard.',
  },
  {
    question: 'Why choose HostXeon for your business website?',
    answer:
      'You get enterprise-grade speed, free SSL security, automated daily backups, and 24/7 expert support without complicated server setup or surprise add-on fees.',
  },
  {
    question: 'How much does HostXeon cost?',
    answer:
      'During our seasonal campaign, you can save up to 80% on your first year of hosting and website builder plans. You can also preview your site with Xeon AI for free—no credit card required.',
  },
  {
    question: 'What kind of customer support does HostXeon provide?',
    answer:
      'Our in-house support specialists are available 24/7/365 via live chat and email. You also get full access to our step-by-step Knowledge Base and video guides.',
  },
  {
    question: 'How does the Xeon AI Website Builder work?',
    answer:
      'Simply describe your business or project in plain English. Xeon AI generates a tailored layout, custom copy, color palette, and key sections like online stores or booking forms in minutes.',
  },
  {
    question: 'Is my website secure on HostXeon?',
    answer:
      'Yes. Every hosting plan includes automatic SSL encryption, DDoS mitigation, proactive malware scanning, and daily backups across redundant cloud clusters.',
  },
  {
    question: 'Where are HostXeon servers located?',
    answer:
      'We operate high-availability data centers across North America and Europe powered by 100% renewable energy, so your visitors enjoy fast load times worldwide.',
  },
  {
    question: 'Do I need coding or design experience?',
    answer:
      'Not at all. Xeon AI handles layout and copy generation automatically, and you can customize every section visually with simple point-and-click controls.',
  },
  {
    question: 'Can I transfer my existing domain or WordPress site to HostXeon?',
    answer:
      'Yes. Domain transfers take just a few clicks with your authorization code, and our automated WordPress migrator moves your existing site safely with zero downtime.',
  },
  {
    question: 'What is included with every web hosting plan?',
    answer:
      'Every plan includes NVMe SSD storage, free SSL certificate, business email accounts on your custom domain, daily backups, and one-click WordPress installation.',
  },
  {
    question: 'Can I upgrade to Cloud VPS as my traffic grows?',
    answer:
      'Yes. You can scale seamlessly from shared web hosting to dedicated Linux or Windows Cloud VPS resources anytime without migrating your files manually.',
  },
  {
    question: 'Do you offer a money-back guarantee?',
    answer:
      'Absolutely. Every new hosting and website builder subscription is backed by our 30-day risk-free money-back guarantee.',
  },
];

export interface FooterLinkItem {
  label: string;
  pageTarget?: PageId;
  target?: string;
  policyId?: 'privacy' | 'terms' | 'cookies' | 'gdpr' | 'sla' | 'aup' | 'refund';
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Hosting Solutions',
    links: [
      { label: 'Web Hosting (cPanel & NVMe)', pageTarget: 'hosting' },
      { label: 'Managed WordPress Hosting', pageTarget: 'wordpress' },
      { label: 'Dedicated Cloud VPS', pageTarget: 'vps' },
      { label: 'Business Email Hosting', pageTarget: 'email' },
      { label: 'Free Zero-Downtime Migration', pageTarget: 'support' },
      { label: 'Reseller & Multi-Site Plans', pageTarget: 'hosting' },
    ],
  },
  {
    title: 'Domains & DNS',
    links: [
      { label: 'Domain Name Search', pageTarget: 'domains' },
      { label: '114+ TLD Pricing Matrix', pageTarget: 'domain-pricing' },
      { label: 'Domain Transfer (+1 Yr)', pageTarget: 'domain-transfer' },
      { label: 'Free Live WHOIS Lookup', pageTarget: 'whois' },
      { label: 'Global Anycast DNS Console', pageTarget: 'domains' },
      { label: 'Free WHOIS Privacy Guard', pageTarget: 'whois' },
    ],
  },
  {
    title: 'Security & AI Platform',
    links: [
      { label: 'Xeon AI Website Builder', pageTarget: 'ai-builder' },
      { label: 'Free Wildcard SSL Certificates', pageTarget: 'email' },
      { label: 'PositiveSSL Multi-Domain', pageTarget: 'email' },
      { label: 'Daily Automated Cloud Backups', pageTarget: 'hosting' },
      { label: 'Imunify360 Malware Shield', pageTarget: 'email' },
      { label: 'FastVPN Zero-Log Tunnel', pageTarget: 'email' },
    ],
  },
  {
    title: 'Help & Resources',
    links: [
      { label: '24/7 Expert Support Chat', pageTarget: 'support' },
      { label: 'Knowledge Base & Tutorials', pageTarget: 'support' },
      { label: 'Server & Network Status (99.99%)', pageTarget: 'support' },
      { label: 'Frequently Asked Questions', pageTarget: 'home', target: 'faq' },
      { label: 'Report Network Abuse', pageTarget: 'support' },
      { label: 'Contact Engineering Desk', pageTarget: 'support' },
    ],
  },
  {
    title: 'Company & Legal',
    links: [
      { label: 'About HostXeon Ltd', pageTarget: 'support' },
      { label: 'Data Center Infrastructure', pageTarget: 'support' },
      { label: '99.9% Uptime SLA Agreement', policyId: 'sla' },
      { label: 'Terms of Service', policyId: 'terms' },
      { label: 'Privacy Policy', policyId: 'privacy' },
      { label: 'Cookie Preferences', policyId: 'cookies' },
      { label: 'GDPR & Data Processing', policyId: 'gdpr' },
      { label: 'Refund Policy (30 Days)', policyId: 'refund' },
    ],
  },
];
