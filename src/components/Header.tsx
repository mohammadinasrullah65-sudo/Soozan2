import { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  Clock,
  Download,
  Globe,
  Hammer,
  HandHeart,
  HeartHandshake,
  LogIn,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  PencilRuler,
  Shield,
  ShoppingBag,
  Smartphone,
  User as UserIcon,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BRAND_LOGO_URL } from '../lib/firebase';
import { LANGUAGE_OPTIONS, isRtlLanguage } from '../lib/i18n';
import { ActiveSection, Language } from '../types/store';
import { BuyersView } from './MobileBottomNav';

interface HeaderProps {
  lang: Language;
  copy: StoreCopy;
  activeSection: ActiveSection;
  buyersView: BuyersView;
  cartCount: number;
  ordersCount: number;
  user: User | null;
  isAdmin: boolean;
  pendingSamplesCount?: number;
  pendingAdminCount?: number;
  onChangeLanguage: (lang: Language) => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenPendingSamples?: () => void;
  onOpenProducerPayouts?: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onSelectSection: (section: ActiveSection) => void;
  onSelectBuyersView: (view: BuyersView) => void;
}

export function Header({
  lang,
  copy,
  activeSection,
  buyersView,
  cartCount,
  ordersCount,
  user,
  isAdmin,
  pendingSamplesCount = 0,
  pendingAdminCount = 0,
  onChangeLanguage,
  onOpenCart,
  onOpenOrders,
  onOpenPendingSamples,
  onOpenProducerPayouts,
  onSignIn,
  onSignOut,
  onSelectSection,
  onSelectBuyersView,
}: HeaderProps) {
  const [optionsMenuOpen, setOptionsMenuOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const headerRef = useRef<HTMLElement | null>(null);
  const rtl = isRtlLanguage(lang);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOptionsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOptionsMenuOpen(false);
        setShowIOSGuide(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateBuyersView = (view: BuyersView) => {
    setOptionsMenuOpen(false);
    onSelectSection('buyers');
    onSelectBuyersView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateWorkspace = (section: ActiveSection, anchorId?: string) => {
    setOptionsMenuOpen(false);
    onSelectSection(section);
    if (anchorId) {
      window.setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const canShowInstall = !isInstalled && (isInstallable || isIOS);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#E6DFD2] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo + Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateBuyersView('shop');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102A54]"
          >
            <img
              src={BRAND_LOGO_URL}
              alt={copy.brandName}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full border border-[#E6DFD2] bg-[#FAF7F2] object-cover sm:h-10 sm:w-10"
            />
            <span className="font-display text-2xl font-bold tracking-tight text-[#102A54]">
              {copy.brandName}
            </span>
          </a>

          {/* Concise single-line desktop navigation */}
          <nav
            aria-label={rtl ? 'اصلي لارښود' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-[#57534E] lg:flex"
          >
            <button
              type="button"
              onClick={() => navigateBuyersView('shop')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54] ${
                activeSection === 'buyers' && buyersView === 'shop'
                  ? 'font-semibold text-[#B4533C]'
                  : ''
              }`}
            >
              {copy.bottomNav.buyers}
            </button>
            <button
              type="button"
              onClick={() => navigateWorkspace('producers')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54] ${
                activeSection === 'producers' ? 'font-semibold text-[#B4533C]' : ''
              }`}
            >
              {copy.bottomNav.producers}
            </button>
            <button
              type="button"
              onClick={() => navigateBuyersView('custom')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54] ${
                activeSection === 'buyers' && buyersView === 'custom'
                  ? 'font-semibold text-[#B4533C]'
                  : ''
              }`}
            >
              {copy.bottomNav.customOrder}
            </button>
          </nav>

          {/* Minimal Action Icons: Pending Button (Manager Only) · Bag (with terracotta badge) · Account · 3-Line Menu */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Dedicated Pending Samples Button for Manager */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setOptionsMenuOpen(false);
                  if (onOpenPendingSamples) {
                    onOpenPendingSamples();
                  } else {
                    navigateWorkspace('admin');
                  }
                }}
                aria-label={`${copy.adminPortal.metrics.pending} (${pendingSamplesCount})`}
                title={copy.adminPortal.metrics.pending}
                className={`relative inline-flex h-10 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54] ${
                  pendingSamplesCount > 0
                    ? 'border-[#B4533C]/40 bg-[#FAF7F2] text-[#B4533C] hover:bg-[#B4533C] hover:text-white'
                    : 'border-[#E6DFD2] bg-white text-[#102A54] hover:bg-[#FAF7F2]'
                }`}
              >
                <Clock className="h-[18px] w-[18px] shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">
                  {copy.adminPortal.metrics.pending}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold leading-[20px] tabular-nums ${
                    pendingSamplesCount > 0
                      ? 'bg-[#B4533C] text-white'
                      : 'bg-[#E6DFD2] text-[#102A54]'
                  }`}
                >
                  {pendingSamplesCount}
                </span>
              </button>
            )}

            {/* Shopping Bag Icon with Terracotta Badge */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${copy.bagButton} (${cartCount})`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#102A54] transition-colors hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
            >
              <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.85} aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute end-0.5 top-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[#B4533C] px-1 text-[10px] font-bold leading-[18px] text-white tabular-nums shadow-sm"
              >
                {cartCount}
              </span>
            </button>

            {/* Account / Orders Icon */}
            <button
              type="button"
              onClick={() => {
                if (user) {
                  onOpenOrders();
                } else {
                  onSignIn();
                }
              }}
              aria-label={user ? copy.sections.myOrdersButton : copy.sections.signIn}
              title={
                user
                  ? user.displayName || user.email || copy.sections.myOrdersButton
                  : copy.sections.signIn
              }
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#102A54] transition-colors hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
            >
              <UserIcon className="h-[22px] w-[22px]" strokeWidth={1.85} aria-hidden="true" />
              {user && ordersCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-[#B58D45]"
                />
              )}
            </button>

            {/* 3-Line Hamburger Menu housing ALL remaining sections */}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={optionsMenuOpen}
                aria-label={copy.menu.buttonLabel}
                onClick={() => setOptionsMenuOpen((prev) => !prev)}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#102A54] transition-colors hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
              >
                {optionsMenuOpen ? (
                  <X className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                )}
                {isAdmin && pendingAdminCount > 0 && !optionsMenuOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute end-0.5 top-0.5 inline-flex min-w-[17px] items-center justify-center rounded-full bg-[#B4533C] px-1 text-[10px] font-bold leading-[17px] text-white tabular-nums shadow-sm"
                  >
                    {pendingAdminCount}
                  </span>
                )}
              </button>

              {optionsMenuOpen && (
                <div
                  role="menu"
                  className="absolute end-0 top-full z-50 mt-2 max-h-[calc(100vh-5.5rem)] w-72 overflow-y-auto rounded-2xl border border-[#E6DFD2] bg-white shadow-xl"
                >
                  {/* Group 1: Language Switcher */}
                  <div className="border-b border-[#E6DFD2] p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#B58D45]">
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.menu.languageLabel}</span>
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {LANGUAGE_OPTIONS.map((option) => {
                        const selected = option.id === lang;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => {
                              onChangeLanguage(option.id);
                              setOptionsMenuOpen(false);
                            }}
                            className={`rounded-xl border px-2 py-2 text-xs font-medium transition-colors ${
                              selected
                                ? 'border-[#102A54] bg-[#102A54] text-white'
                                : 'border-[#E6DFD2] bg-[#FAF7F2] text-[#102A54] hover:border-[#B58D45]'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Group 2: Main Workspaces */}
                  <div className="border-b border-[#E6DFD2] p-2">
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                      {copy.menu.portalsTitle}
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('shop')}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
                        activeSection === 'buyers' && buyersView === 'shop'
                          ? 'bg-[#102A54] text-white'
                          : 'text-[#102A54] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingBag
                          className={`h-3.5 w-3.5 ${
                            activeSection === 'buyers' && buyersView === 'shop'
                              ? 'text-[#D9C398]'
                              : 'text-[#B58D45]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{copy.sections.buyersTab}</span>
                      </span>
                      {activeSection === 'buyers' && buyersView === 'shop' && (
                        <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateWorkspace('producers')}
                      className={`mt-1 flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
                        activeSection === 'producers'
                          ? 'bg-[#102A54] text-white'
                          : 'text-[#102A54] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Hammer
                          className={`h-3.5 w-3.5 ${
                            activeSection === 'producers' ? 'text-[#D9C398]' : 'text-[#B58D45]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{copy.sections.producersTab}</span>
                      </span>
                      {activeSection === 'producers' && (
                        <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                      )}
                    </button>

                    {isAdmin && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => navigateWorkspace('admin')}
                        className={`mt-1 flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
                          activeSection === 'admin'
                            ? 'bg-[#B58D45] text-white'
                            : 'text-[#102A54] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.sections.adminTab}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          {pendingAdminCount > 0 && (
                            <span
                              className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold leading-[18px] tabular-nums ${
                                activeSection === 'admin'
                                  ? 'bg-white text-[#B4533C]'
                                  : 'bg-[#B4533C] text-white'
                              }`}
                            >
                              {pendingAdminCount}
                            </span>
                          )}
                          {activeSection === 'admin' && (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Group 3: Remaining Sections inside 3-Line Menu */}
                  <div className="border-b border-[#E6DFD2] p-2">
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                      {copy.menu.exploreTitle}
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('custom')}
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-start text-xs font-medium transition-colors ${
                        activeSection === 'buyers' && buyersView === 'custom'
                          ? 'bg-[#FAF7F2] text-[#B4533C]'
                          : 'text-[#102A54] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <PencilRuler className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                      <span>{copy.menu.customOrders}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('reviews')}
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-start text-xs transition-colors ${
                        activeSection === 'buyers' && buyersView === 'reviews'
                          ? 'bg-[#FAF7F2] font-medium text-[#B4533C]'
                          : 'text-[#171717] hover:bg-[#FAF7F2] hover:text-[#102A54]'
                      }`}
                    >
                      <MessageSquareQuote
                        className="h-3.5 w-3.5 text-[#B58D45]"
                        aria-hidden="true"
                      />
                      <span>{copy.menu.reviewsLabel}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        if (onOpenProducerPayouts) {
                          setOptionsMenuOpen(false);
                          onOpenProducerPayouts();
                        } else {
                          navigateWorkspace('producers', 'artisan-payout-confirmations');
                        }
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      <HandHeart className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                      <span>{copy.menu.payoutsLabel}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('aid')}
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-start text-xs font-medium transition-colors ${
                        activeSection === 'buyers' && buyersView === 'aid'
                          ? 'bg-[#FAF7F2] text-[#B4533C]'
                          : 'text-[#B4533C] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.nav.aid}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('story')}
                      className={`block w-full rounded-xl px-2.5 py-2 text-start text-xs transition-colors ${
                        activeSection === 'buyers' && buyersView === 'story'
                          ? 'bg-[#FAF7F2] font-medium text-[#B4533C]'
                          : 'text-[#171717] hover:bg-[#FAF7F2] hover:text-[#102A54]'
                      }`}
                    >
                      {copy.nav.story}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateBuyersView('contact')}
                      className={`block w-full rounded-xl px-2.5 py-2 text-start text-xs transition-colors ${
                        activeSection === 'buyers' && buyersView === 'contact'
                          ? 'bg-[#FAF7F2] font-medium text-[#B4533C]'
                          : 'text-[#171717] hover:bg-[#FAF7F2] hover:text-[#102A54]'
                      }`}
                    >
                      {copy.nav.contact}
                    </button>
                  </div>

                  {/* Group 4: Account & App Install */}
                  <div className="bg-[#FAF7F2]/70 p-2">
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                      {copy.menu.accountTitle}
                    </p>

                    {canShowInstall && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOptionsMenuOpen(false);
                          if (isInstallable) {
                            void install();
                          } else if (isIOS) {
                            setShowIOSGuide(true);
                          }
                        }}
                        className="mb-1.5 flex w-full items-center gap-2 rounded-xl border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] transition-colors hover:border-[#B58D45]"
                      >
                        {isIOS ? (
                          <Smartphone className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        ) : (
                          <Download className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        )}
                        <span>{copy.pwa.installButton}</span>
                      </button>
                    )}

                    {user ? (
                      <div className="space-y-1">
                        <div className="px-2.5 py-1 text-[11px] text-[#57534E]">
                          {copy.sections.signedInAs}{' '}
                          <strong className="font-medium text-[#102A54]">
                            {user.displayName || user.email}
                          </strong>
                        </div>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOptionsMenuOpen(false);
                            onOpenOrders();
                          }}
                          className="flex w-full items-center gap-2 rounded-xl border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
                        >
                          <Package className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                          <span>
                            {copy.sections.myOrdersButton} ({ordersCount})
                          </span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOptionsMenuOpen(false);
                            onSignOut();
                          }}
                          className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-start text-xs font-medium text-[#57534E] hover:bg-white hover:text-[#102A54]"
                        >
                          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.sections.signOut}</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOptionsMenuOpen(false);
                          onSignIn();
                        }}
                        className="flex w-full items-center gap-2 rounded-xl border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
                      >
                        <LogIn className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.sections.signIn}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A54]/60 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-sm rounded-2xl border border-[#E6DFD2] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD2] pb-3">
              <h3 className="font-display text-lg font-semibold text-[#102A54]">
                {copy.pwa.iosModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label={copy.pwa.iosClose}
                className="text-[#57534E] hover:text-[#102A54]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#57534E]">
              <p>{copy.pwa.iosStep1}</p>
              <p>{copy.pwa.iosStep2}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full rounded-xl bg-[#102A54] py-2.5 text-xs font-semibold text-white hover:bg-[#183B75]"
            >
              {copy.pwa.iosClose}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
