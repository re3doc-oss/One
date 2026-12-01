import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BentoGridSection } from './components/BentoGridSection';
import { ShowcaseCarousel } from './components/ShowcaseCarousel';
import { WordPressHostingShowcase } from './components/WordPressHostingShowcase';
import { VpsInfrastructureShowcase } from './components/VpsInfrastructureShowcase';
import { PricingShowcaseSection } from './components/PricingShowcaseSection';
import { ReviewsAndTestimonial } from './components/ReviewsAndTestimonial';
import { AiBuilderPromptSection } from './components/AiBuilderPromptSection';
import { SupportAndFaqSection } from './components/SupportAndFaqSection';
import { Footer } from './components/Footer';
import { HostingPage } from './components/pages/HostingPage';
import { WordPressPage } from './components/pages/WordPressPage';
import { VpsPage } from './components/pages/VpsPage';
import { DomainsPage } from './components/pages/DomainsPage';
import { DomainPricingPage } from './components/pages/DomainPricingPage';
import { DomainTransferPage } from './components/pages/DomainTransferPage';
import { WhoisLookupPage } from './components/pages/WhoisLookupPage';
import { AiBuilderPage } from './components/pages/AiBuilderPage';
import { EmailSecurityPage } from './components/pages/EmailSecurityPage';
import { SupportCompanyPage } from './components/pages/SupportCompanyPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { TldLandingPage } from './components/pages/TldLandingPage';
import {
  CartCheckoutDrawer,
  MigrationModal,
  ClientPanelModal,
} from './components/ActionModals';
import { CartItem, PageId } from './types/navigation';
import {
  parseItemPrice,
  inferBillingUnit,
  inferDomainRenewalPrice,
} from './utils/cartMath';
import { getTldEntry, tldToSlug } from './data/domainsData';
import {
  WHMCS_CONFIG,
  readCookieValue,
  clearWhmcsClearedFlag,
  buildWhmcsCartBridgeUrl,
} from './data/whmcsConfig';

const CART_STORAGE_KEY = 'hostxeon_cart_v1';

const VALID_PAGES: PageId[] = [
  'home',
  'hosting',
  'wordpress',
  'vps',
  'domains',
  'domain-pricing',
  'domain-transfer',
  'whois',
  'tld-landing',
  'ai-builder',
  'email',
  'support',
  'checkout',
];

const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  hosting: 'Web & Cloud Hosting',
  wordpress: 'Managed WordPress',
  vps: 'Cloud VPS Servers',
  domains: 'Domain Name Search',
  'domain-pricing': 'Domain Pricing',
  'domain-transfer': 'Domain Transfer',
  whois: 'WHOIS Lookup',
  'tld-landing': 'Domain Extension',
  'ai-builder': 'Xeon AI Builder',
  email: 'Email, Security & SEO',
  support: '24/7 Support & Company',
  checkout: 'Cart & Checkout',
};

const PAGE_SEO: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'HostXeon — Websites, Cloud Hosting & Domains',
    description:
      'Launch your website in minutes with Xeon AI Builder, register 110+ domain extensions with free lifetime WHOIS privacy, and scale on NVMe cloud hosting.',
  },
  hosting: {
    title: 'Web & Cloud Hosting — High-Speed NVMe | HostXeon',
    description:
      'Managed NVMe cloud hosting with free domain, automatic SSL, daily backups, and 99.99% uptime SLA.',
  },
  wordpress: {
    title: 'Managed WordPress Hosting — LiteSpeed & Staging | HostXeon',
    description:
      'Optimized managed WordPress hosting with one-click staging, automated core updates, and malware shielding.',
  },
  vps: {
    title: 'NVMe Cloud VPS Servers — Full Root KVM | HostXeon',
    description:
      'Dedicated-resource KVM NVMe VPS hosting with instant scaling, IPv4/IPv6, and global data centers.',
  },
  domains: {
    title: 'Domain Name Search — 110+ Extensions & Free Privacy | HostXeon',
    description:
      'Search and register global gTLDs and country ccTLDs live with free lifetime WHOIS privacy protection and Anycast DNS.',
  },
  'domain-pricing': {
    title: 'Domain Pricing & TLD Directory — 110+ Extensions | HostXeon',
    description:
      'Transparent first-year promo, transfer, and renewal pricing across 110+ domain extensions including .com, .ai, .io, .pk, and .co.uk.',
  },
  'domain-transfer': {
    title: 'Domain Transfer — Live Lock Check & Free Extension | HostXeon',
    description:
      'Transfer your domain to HostXeon with live registrar lock verification, zero downtime, +1 year extension, and free WHOIS privacy.',
  },
  whois: {
    title: 'Live WHOIS & RDAP Domain Lookup Tool | HostXeon',
    description:
      'Check live registrar, registration dates, expiry, EPP lock status, and nameservers via authoritative RDAP & DNS.',
  },
  'tld-landing': {
    title: 'Register Domain Extensions — Free WHOIS Privacy | HostXeon',
    description:
      'Register top global and country domain extensions with transparent renewal pricing, DNSSEC, and free lifetime privacy protection.',
  },
  'ai-builder': {
    title: 'Xeon AI Website Builder — Launch Faster | HostXeon',
    description:
      'Describe your business and generate a responsive website in seconds with built-in NVMe hosting.',
  },
  email: {
    title: 'Business Email, SSL & Site Security | HostXeon',
    description:
      'Custom domain email mailboxes, Wildcard SSL certificates, and real-time security protection.',
  },
  support: {
    title: '24/7 Expert Support & Infrastructure | HostXeon',
    description:
      'Round-the-clock live engineering support, free zero-downtime migrations, and enterprise infrastructure.',
  },
  checkout: {
    title: 'Shopping Cart & Encrypted Checkout | HostXeon',
    description:
      'Review your domains and cloud hosting services with transparent multi-year pricing and instant provisioning.',
  },
};

function readRouteFromLocation(): {
  page: PageId;
  tldSlug?: string;
  whoisDomain?: string;
} {
  // Backwards-compatible support for legacy #/... URLs
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const [hashPath, hashQuery] = hash.slice(2).split('?');
    if (hashPath.startsWith('domains/') && hashPath.slice(8)) {
      return { page: 'tld-landing', tldSlug: hashPath.slice(8).toLowerCase() };
    }
    const raw = hashPath as PageId;
    if (VALID_PAGES.includes(raw) && raw !== 'tld-landing') {
      const params = new URLSearchParams(hashQuery || '');
      return {
        page: raw,
        whoisDomain: params.get('domain') || undefined,
      };
    }
  }

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/') return { page: 'home' };

  const clean = pathname.replace(/^\//, '');
  if (clean.startsWith('domains/')) {
    const slug = clean.slice('domains/'.length).toLowerCase();
    if (slug && getTldEntry(slug)) {
      return { page: 'tld-landing', tldSlug: slug };
    }
    return { page: 'domains' };
  }

  const pageCandidate = clean as PageId;
  if (VALID_PAGES.includes(pageCandidate) && pageCandidate !== 'tld-landing') {
    const params = new URLSearchParams(window.location.search);
    return {
      page: pageCandidate,
      whoisDomain: params.get('domain') || undefined,
    };
  }

  return { page: 'home' };
}

function pageToPath(page: PageId, param?: string): string {
  if (page === 'home') return '/';
  if (page === 'tld-landing') return `/domains/${tldToSlug(param || 'com')}`;
  if (page === 'whois' && param) {
    return `/whois?domain=${encodeURIComponent(param)}`;
  }
  return `/${page}`;
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const initialRoute = readRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [activeTldSlug, setActiveTldSlug] = useState<string>(
    initialRoute.tldSlug || 'com'
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadSavedCart());
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [migrationOpen, setMigrationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [domainSearchState, setDomainSearchState] = useState<{
    query: string;
    trigger: number;
  }>({ query: '', trigger: 0 });
  const [whoisLookupState, setWhoisLookupState] = useState<{
    domain: string;
    trigger: number;
  }>(() => ({
    domain: initialRoute.whoisDomain || '',
    trigger: initialRoute.whoisDomain ? 1 : 0,
  }));

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  // Sync WHMCS post-purchase cleared cookie when returning from portal checkout
  useEffect(() => {
    const syncWhmcsClearCookie = () => {
      if (readCookieValue(WHMCS_CONFIG.clearedCookieName) === '1') {
        setCartItems([]);
        setPromoCode(null);
        clearWhmcsClearedFlag();
      }
    };
    syncWhmcsClearCookie();
    window.addEventListener('focus', syncWhmcsClearCookie);
    return () => window.removeEventListener('focus', syncWhmcsClearCookie);
  }, []);

  // Listen to browser back/forward navigation (clean paths & legacy hashes)
  useEffect(() => {
    const onRouteChange = () => {
      const next = readRouteFromLocation();
      setCurrentPage(next.page);
      if (next.tldSlug) setActiveTldSlug(next.tldSlug);
      if (next.whoisDomain) {
        setWhoisLookupState((prev) => ({
          domain: next.whoisDomain!,
          trigger: prev.trigger + 1,
        }));
      }
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  // Dynamic SEO <title> and <meta name="description"> per route & TLD
  useEffect(() => {
    let title = PAGE_SEO[currentPage].title;
    let description = PAGE_SEO[currentPage].description;

    if (currentPage === 'tld-landing') {
      const tldEntry = getTldEntry(activeTldSlug);
      const tldUpper = (tldEntry?.tld || `.${activeTldSlug}`).toUpperCase();
      title = `Register ${tldUpper} Domains (${tldEntry?.firstYear || '$9.99'}/yr) — Free Privacy | HostXeon`;
      description = `Search and register ${tldUpper} (${tldEntry?.tag || 'Global'}) domain names from ${
        tldEntry?.firstYear || '$9.99'
      }/yr. Includes free lifetime WHOIS privacy, Anycast DNS, and instant setup.`;
    }

    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [currentPage, activeTldSlug]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateTo = (page: PageId, param?: string) => {
    setCurrentPage(page);

    if (page === 'tld-landing') {
      const slug = tldToSlug(param || 'com');
      setActiveTldSlug(slug);
      window.history.pushState(null, '', pageToPath('tld-landing', slug));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'whois') {
      if (param) {
        setWhoisLookupState((prev) => ({
          domain: param,
          trigger: prev.trigger + 1,
        }));
      }
      window.history.pushState(null, '', pageToPath('whois', param));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'domains') {
      if (param) {
        setDomainSearchState((prev) => ({
          query: param,
          trigger: prev.trigger + 1,
        }));
      }
      window.history.pushState(null, '', pageToPath('domains'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'home') {
      window.history.pushState(null, '', '/');
      window.setTimeout(() => {
        if (param) {
          scrollToSection(param);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
      return;
    }

    window.history.pushState(null, '', pageToPath(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4000);
  };

  const addItemToCart = (
    label: string,
    price: string,
    category: 'hosting' | 'domain' | 'vps' | 'addon' = 'hosting',
    meta?: {
      renewalNumeric?: number;
      actionType?: 'register' | 'transfer';
      eppCode?: string;
    }
  ) => {
    const existing = cartItems.find(
      (i) => i.label.toLowerCase() === label.toLowerCase()
    );
    if (existing) {
      showToast(`${label} is already in your cart`);
      return;
    }

    const numericMonthly = parseItemPrice(price);
    const billingUnit = inferBillingUnit(price, category);
    const defaultTerm = billingUnit === 'year' ? 1 : 12;
    const renewalNumeric =
      category === 'domain'
        ? meta?.renewalNumeric ?? inferDomainRenewalPrice(label, numericMonthly)
        : undefined;

    const newItem: CartItem = {
      id: `${label}-${Date.now()}`,
      label,
      price,
      numericMonthly,
      renewalNumeric,
      billingUnit,
      termCount: defaultTerm,
      autoRenew: true,
      whoisPrivacy: category === 'domain',
      premiumDns: false,
      positiveSsl: false,
      category,
      actionType: meta?.actionType,
      eppCode: meta?.eppCode,
    };

    setCartItems((prev) => [...prev, newItem]);
    showToast(`${label} (${price}) added to your cart`);
  };

  const updateCartItem = (id: string, patch: Partial<CartItem>) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleInspectWhois = (domain: string) => {
    navigateTo('whois', domain);
  };

  const handleBentoFeatureSelect = (featureId: string) => {
    if (featureId === 'ai-builder') return navigateTo('ai-builder');
    if (featureId === 'showcase') return navigateTo('wordpress');
    if (featureId === 'vps') return navigateTo('vps');
    if (featureId === 'pricing') return navigateTo('hosting');
    if (featureId === 'domain-search') return navigateTo('domains');
    if (featureId === 'email') return navigateTo('email');
    scrollToSection(featureId);
  };

  const currentTldDisplay = (
    getTldEntry(activeTldSlug)?.tld || `.${activeTldSlug}`
  ).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414] overflow-x-hidden">
      <Header
        cartCount={cartItems.length}
        currentPage={currentPage}
        onOpenCart={() => setCartOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onNavigate={navigateTo}
      />

      {/* Sub-Page Breadcrumb Strip */}
      {currentPage !== 'home' && (
        <div className="w-full bg-[#F7F8F7] border-b border-neutral-200 py-3">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 text-[13px]">
            <div className="flex items-center gap-2 text-neutral-500 flex-wrap">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#023324] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
              {currentPage === 'tld-landing' && (
                <>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => navigateTo('domain-pricing')}
                    className="font-semibold text-[#023324] hover:underline cursor-pointer"
                  >
                    Domain Pricing
                  </button>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#141414]">
                {currentPage === 'tld-landing'
                  ? `${currentTldDisplay} Domains`
                  : PAGE_LABELS[currentPage]}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMigrationOpen(true)}
              className="hidden sm:inline-block font-semibold text-[#023324] hover:underline cursor-pointer shrink-0"
            >
              Free Site Migration →
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onScrollToSection={scrollToSection}
              onSearchDomain={(q) => {
                setDomainSearchState((prev) => ({
                  query: q,
                  trigger: prev.trigger + 1,
                }));
                navigateTo('domains');
              }}
            />

            <PricingShowcaseSection
              onSelectPlan={(plan, price) =>
                addItemToCart(plan, price, 'hosting')
              }
            />

            <BentoGridSection onSelectFeature={handleBentoFeatureSelect} />

            <ShowcaseCarousel
              onStartTrial={() => navigateTo('ai-builder')}
              onSeeFeatures={() => navigateTo('hosting')}
            />

            <WordPressHostingShowcase
              onNavigate={navigateTo}
              onAddToCart={addItemToCart}
            />

            <VpsInfrastructureShowcase
              onNavigate={navigateTo}
              onAddToCart={addItemToCart}
            />

            <ReviewsAndTestimonial
              onStartTrial={() => navigateTo('ai-builder')}
              onSeeFeatures={() => navigateTo('hosting')}
            />

            <AiBuilderPromptSection />

            <SupportAndFaqSection onScrollToSection={scrollToSection} />
          </>
        )}

        {currentPage === 'hosting' && (
          <HostingPage
            onAddToCart={addItemToCart}
            onOpenMigration={() => setMigrationOpen(true)}
            onNavigate={(p) => navigateTo(p)}
          />
        )}

        {currentPage === 'wordpress' && (
          <WordPressPage
            onAddToCart={addItemToCart}
            onOpenMigration={() => setMigrationOpen(true)}
          />
        )}

        {currentPage === 'vps' && <VpsPage onAddToCart={addItemToCart} />}

        {currentPage === 'domains' && (
          <DomainsPage
            onAddToCart={addItemToCart}
            onNavigate={navigateTo}
            onInspectWhois={handleInspectWhois}
            initialSearchQuery={domainSearchState.query}
            searchTrigger={domainSearchState.trigger}
          />
        )}

        {currentPage === 'domain-pricing' && (
          <DomainPricingPage
            onAddToCart={addItemToCart}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'domain-transfer' && (
          <DomainTransferPage
            onAddToCart={addItemToCart}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'whois' && (
          <WhoisLookupPage
            onNavigate={navigateTo}
            onAddToCart={addItemToCart}
            initialDomain={whoisLookupState.domain}
            lookupTrigger={whoisLookupState.trigger}
          />
        )}

        {currentPage === 'tld-landing' && (
          <TldLandingPage
            tldSlug={activeTldSlug}
            onAddToCart={addItemToCart}
            onNavigate={navigateTo}
            onInspectWhois={handleInspectWhois}
          />
        )}

        {currentPage === 'ai-builder' && (
          <AiBuilderPage onAddToCart={addItemToCart} />
        )}

        {currentPage === 'email' && (
          <EmailSecurityPage onAddToCart={addItemToCart} />
        )}

        {currentPage === 'support' && (
          <SupportCompanyPage onOpenMigration={() => setMigrationOpen(true)} />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            promoCode={promoCode}
            onApplyPromo={setPromoCode}
            onUpdateItem={updateCartItem}
            onRemoveItem={removeCartItem}
            onAddToCart={addItemToCart}
            onClearCart={() => setCartItems([])}
            onNavigate={navigateTo}
            onOpenControlPanel={() => setLoginOpen(true)}
          />
        )}
      </main>

      <Footer onScrollToSection={scrollToSection} onNavigate={navigateTo} />

      {/* Cart Toast Notification with Quick Checkout Action */}
      {toastMessage && (
        <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-5 sm:bottom-5 z-50 bg-[#023324] text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-400/30 flex items-center justify-between gap-3 text-xs font-medium">
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-[#FFC700] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="underline text-white/85 hover:text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              Cart
            </button>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                if (WHMCS_CONFIG.integrationMode === 'whmcs_handoff') {
                  window.location.assign(buildWhmcsCartBridgeUrl(cartItems, promoCode));
                } else {
                  navigateTo('checkout');
                }
              }}
              className="bg-[#FFC700] text-[#141414] px-2.5 py-1 rounded font-bold cursor-pointer whitespace-nowrap"
            >
              Checkout →
            </button>
          </div>
        </div>
      )}

      {/* Interactive Modals */}
      <CartCheckoutDrawer
        open={cartOpen}
        items={cartItems}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateItem={updateCartItem}
        onClose={() => setCartOpen(false)}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCartItems([])}
        onNavigate={(p) => navigateTo(p)}
      />

      <MigrationModal
        open={migrationOpen}
        onClose={() => setMigrationOpen(false)}
      />

      <ClientPanelModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onNavigate={(p) => navigateTo(p)}
      />
    </div>
  );
}
