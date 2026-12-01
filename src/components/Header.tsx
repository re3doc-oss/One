import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ShoppingCart,
  User,
  ArrowRight,
  X,
  Menu,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  MAIN_NAV_ITEMS,
} from '../data/homepageData';
import { PageId } from '../types/navigation';

interface HeaderProps {
  cartCount: number;
  currentPage: PageId;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const BrandLogo: React.FC<{ variant?: 'dark' | 'light' }> = ({
  variant = 'dark',
}) => (
  <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
    <span
      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
        variant === 'light'
          ? 'bg-[#FFC700] text-[#041D15]'
          : 'bg-[#023324] text-[#FFC700]'
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2L14.6 8.8L21.5 11.5L14.6 14.2L12 21L9.4 14.2L2.5 11.5L9.4 8.8L12 2Z" />
      </svg>
    </span>
    <span
      className={`font-display font-extrabold text-[22px] tracking-[-0.03em] ${
        variant === 'light' ? 'text-white' : 'text-[#023324]'
      }`}
    >
      {BRAND_CONFIG.name}
    </span>
  </span>
);

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  currentPage,
  onOpenCart,
  onOpenLogin,
  onNavigate,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id: string) => {
    cancelScheduledClose();
    setActiveDropdown(id);
  };

  const scheduleCloseMenu = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 140);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelScheduledClose();
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="w-full bg-white sticky top-0 z-40 border-b border-neutral-200/80 shadow-2xs"
    >
      {/* Top Announcement Strip */}
      <div className="w-full bg-[#FFC700] py-1.5 sm:py-2 px-3 sm:px-4 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('hosting')}
          className="max-w-full min-w-0 inline-flex items-center justify-center gap-2 text-[#141414] hover:opacity-85 transition-opacity cursor-pointer text-center"
        >
          <span className="inline-block bg-[#141414] text-[#FFC700] font-extrabold text-[10px] leading-none px-2 py-1 rounded-[3px] tracking-wider uppercase shrink-0">
            {BRAND_CONFIG.campaignBadgeTop}
          </span>
          <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight truncate">
            <span className="hidden sm:inline">Launch your website in minutes — </span>
            Save up to 80% on hosting &amp; {BRAND_CONFIG.aiName} plans →
          </span>
        </button>
      </div>

      {/* Unified Single-Row Navigation */}
      <div className="w-full bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-[56px] sm:h-[66px] flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveDropdown(null);
              onNavigate('home');
            }}
            aria-label={BRAND_CONFIG.name}
            className="shrink-0 cursor-pointer"
          >
            <BrandLogo variant="dark" />
          </button>

          {/* Center: Clean Deduplicated Desktop Navigation (Hover + Click) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {MAIN_NAV_ITEMS.map((item, idx) => {
              const hasSubItems = !!item.items && item.items.length > 0;
              const isOpen = activeDropdown === item.id;
              const isActivePage =
                currentPage === item.pageTarget ||
                (item.items?.some((sub) => sub.pageTarget === currentPage) ?? false);

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => {
                    if (hasSubItems) {
                      openMenu(item.id);
                    } else {
                      cancelScheduledClose();
                      setActiveDropdown(null);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hasSubItems) scheduleCloseMenu();
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={hasSubItems ? isOpen : undefined}
                    onClick={() => {
                      if (hasSubItems) {
                        setActiveDropdown(isOpen ? null : item.id);
                      } else {
                        setActiveDropdown(null);
                        onNavigate(item.pageTarget);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[14px] transition-colors whitespace-nowrap cursor-pointer ${
                      isOpen || isActivePage
                        ? 'text-[#023324] bg-[#F2F6F4] font-semibold'
                        : 'text-[#1F2937] font-medium hover:text-[#023324] hover:bg-[#F7F8F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-[#00A859] text-white text-[9.5px] font-bold tracking-wider px-1.5 py-0.5 rounded-[3px] leading-none">
                        {item.badge}
                      </span>
                    )}
                    {hasSubItems && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#023324]' : ''
                        }`}
                      />
                    )}
                  </button>

                  {hasSubItems && isOpen && (
                    <div
                      className={`absolute top-full pt-2 z-50 ${
                        idx >= 3 ? 'right-0' : 'left-0'
                      }`}
                    >
                      <div
                        className={`bg-white border border-neutral-200 rounded-2xl shadow-2xl p-3 ${
                          item.items!.length >= 4 ? 'w-[560px]' : 'w-[350px]'
                        }`}
                      >
                        <div
                          className={`grid gap-1.5 ${
                            item.items!.length >= 4 ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {item.items!.map((sub) => {
                            const subActive =
                              currentPage === sub.pageTarget && !sub.sectionTarget;
                            return (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => {
                                  setActiveDropdown(null);
                                  onNavigate(sub.pageTarget, sub.sectionTarget);
                                }}
                                className={`w-full text-left p-3 rounded-xl transition-colors flex items-start justify-between gap-2.5 cursor-pointer ${
                                  subActive
                                    ? 'bg-[#F0F7F4]'
                                    : 'hover:bg-[#F5F7F6]'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[13.5px] font-bold text-[#141414]">
                                      {sub.label}
                                    </span>
                                    {sub.badge && (
                                      <span className="bg-[#00A859] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[3px]">
                                        {sub.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[12px] text-neutral-500 mt-0.5 leading-snug">
                                    {sub.description}
                                  </p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-1" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Desktop Utility Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-[13.5px] font-semibold text-[#141414] transition-colors whitespace-nowrap cursor-pointer"
            >
              <User className="w-4 h-4 text-neutral-600" />
              Log in
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#023324] hover:bg-[#044733] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 text-[#FFC700]" />
              <span>Cart</span>
              <span className="tabular-nums bg-white/15 px-1.5 py-0.5 rounded text-[11.5px] font-bold leading-none">
                {cartCount}
              </span>
            </button>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-neutral-200 text-[12.5px] font-semibold cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="tabular-nums">{cartCount}</span>
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-neutral-300 text-[12.5px] font-semibold cursor-pointer whitespace-nowrap"
            >
              <User className="w-4 h-4" />
              <span>Log in</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg border border-neutral-200 text-neutral-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-1 max-h-[78vh] overflow-y-auto shadow-lg">
          {MAIN_NAV_ITEMS.map((item) => (
            <div key={item.id} className="border-b border-neutral-100 pb-2 pt-1 last:border-none">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.pageTarget);
                }}
                className="w-full min-h-[44px] flex items-center justify-between py-2 text-[15px] font-bold text-[#141414] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="bg-[#00A859] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </button>
              {item.items && item.items.length > 0 && (
                <div className="pl-3 space-y-0.5 pb-1">
                  {item.items.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(sub.pageTarget, sub.sectionTarget);
                      }}
                      className="w-full min-h-[40px] flex items-center text-left py-2 text-[13.5px] text-neutral-600 hover:text-[#023324] cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('hosting');
              }}
              className="min-h-[44px] py-2.5 px-3 rounded-lg bg-[#FFC700] text-[#141414] font-bold text-[13px] text-center cursor-pointer"
            >
              View Plans
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('support');
              }}
              className="min-h-[44px] py-2.5 px-3 rounded-lg bg-[#F7F8F7] border border-neutral-200 text-[#141414] font-semibold text-[13px] text-center cursor-pointer"
            >
              24/7 Support
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
