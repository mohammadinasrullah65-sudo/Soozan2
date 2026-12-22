import { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  ChevronDown,
  Download,
  Globe,
  Hammer,
  LogIn,
  LogOut,
  Menu,
  Package,
  Shield,
  ShoppingBag,
  Smartphone,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BRAND_LOGO_URL } from '../lib/firebase';
import { LANGUAGE_OPTIONS, isRtlLanguage } from '../lib/i18n';
import { ActiveSection, Language } from '../types/store';

interface HeaderProps {
  lang: Language;
  copy: StoreCopy;
  activeSection: ActiveSection;
  cartCount: number;
  ordersCount: number;
  user: User | null;
  isAdmin: boolean;
  onChangeLanguage: (lang: Language) => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onSelectSection: (section: ActiveSection) => void;
}

export function Header({
  lang,
  copy,
  activeSection,
  cartCount,
  ordersCount,
  user,
  isAdmin,
  onChangeLanguage,
  onOpenCart,
  onOpenOrders,
  onSignIn,
  onSignOut,
  onSelectSection,
}: HeaderProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [optionsMenuOpen, setOptionsMenuOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const headerRef = useRef<HTMLElement | null>(null);
  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.id === lang) ?? LANGUAGE_OPTIONS[0];
  const rtl = isRtlLanguage(lang);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
        setOptionsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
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

  const navigateToStoreSection = (anchorId?: string) => {
    setOptionsMenuOpen(false);
    onSelectSection('buyers');
    if (anchorId) {
      window.setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToWorkspace = (section: ActiveSection) => {
    setOptionsMenuOpen(false);
    onSelectSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canShowInstall = !isInstalled && (isInstallable || isIOS);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#E6DFD2] bg-white/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand Logo + Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateToStoreSection();
            }}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102A54]"
          >
            <img
              src={BRAND_LOGO_URL}
              alt={copy.brandName}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full border border-[#E6DFD2] bg-[#FAF7F2] object-cover sm:h-10 sm:w-10"
            />
            <span className="font-display text-xl font-semibold tracking-tight text-[#102A54] sm:text-2xl">
              {copy.brandName}
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links (Desktop) */}
          <nav
            aria-label={rtl ? 'اصلي لارښود' : 'Primary navigation'}
            className="hidden items-center gap-6 text-sm font-medium text-[#57534E] lg:flex"
          >
            <button
              type="button"
              onClick={() => navigateToStoreSection('collection')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54] ${
                activeSection === 'buyers' ? 'text-[#102A54] font-semibold' : ''
              }`}
            >
              {copy.nav.collection}
            </button>
            <button
              type="button"
              onClick={() => navigateToWorkspace('producers')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54] ${
                activeSection === 'producers' ? 'text-[#102A54] font-semibold' : ''
              }`}
            >
              {copy.nav.producers}
            </button>
            <button
              type="button"
              onClick={() => navigateToStoreSection('community-trust')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
            >
              {copy.menu.reviewsAndTrust}
            </button>
            <button
              type="button"
              onClick={() => navigateToStoreSection('community-aid')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
            >
              {copy.nav.aid}
            </button>
            <button
              type="button"
              onClick={() => navigateToStoreSection('story')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
            >
              {copy.nav.story}
            </button>
          </nav>

          {/* Zone 3: Language Dropdown + Bag + Organized Options Dropdown */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={copy.menu.languageLabel}
                onClick={() => {
                  setLangMenuOpen((prev) => !prev);
                  setOptionsMenuOpen(false);
                }}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#E6DFD2] bg-[#FAF7F2] px-2.5 py-2 text-xs font-medium text-[#102A54] transition-colors duration-150 hover:border-[#B58D45] hover:bg-[#F4EFE6] sm:gap-1.5 sm:px-3 whitespace-nowrap shrink-0"
              >
                <Globe className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                <span>{currentLangOption.shortLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#57534E] transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={copy.menu.languageLabel}
                  className="absolute end-0 top-full z-50 mt-2 w-44 border border-[#E6DFD2] bg-white py-1.5 shadow-lg"
                >
                  <p className="border-b border-[#E6DFD2] px-3.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                    {copy.menu.languageLabel}
                  </p>
                  {LANGUAGE_OPTIONS.map((option) => {
                    const selected = option.id === lang;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onChangeLanguage(option.id);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2.5 text-xs transition-colors hover:bg-[#FAF7F2] ${
                          selected ? 'bg-[#FAF7F2] font-semibold text-[#102A54]' : 'text-[#171717]'
                        }`}
                      >
                        <span>{option.label}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={copy.bagButton}
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#102A54] px-2.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#183B75] sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.bagButton}</span>
              <span className="tabular-nums text-[#D9C398]">({cartCount})</span>
            </button>

            {/* Organized Options Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={optionsMenuOpen}
                onClick={() => {
                  setOptionsMenuOpen((prev) => !prev);
                  setLangMenuOpen(false);
                }}
                className="inline-flex min-h-[40px] items-center gap-1 border border-[#E6DFD2] bg-white px-2.5 py-2 text-xs font-semibold text-[#102A54] transition-colors duration-150 hover:border-[#B58D45] hover:bg-[#FAF7F2] sm:gap-1.5 sm:px-3 whitespace-nowrap shrink-0"
              >
                {optionsMenuOpen ? (
                  <X className="h-4 w-4 text-[#102A54]" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4 text-[#102A54]" aria-hidden="true" />
                )}
                <span>{copy.menu.buttonLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#57534E] transition-transform duration-150 ${
                    optionsMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {optionsMenuOpen && (
                <div
                  role="menu"
                  className="absolute end-0 top-full z-50 mt-2 max-h-[calc(100vh-5rem)] w-72 overflow-y-auto border border-[#E6DFD2] bg-white shadow-xl"
                >
                  {/* Group 1: Main Workspaces */}
                  <div className="border-b border-[#E6DFD2] p-2">
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                      {copy.menu.portalsTitle}
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToWorkspace('buyers')}
                      className={`flex w-full items-center justify-between gap-2 px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
                        activeSection === 'buyers'
                          ? 'bg-[#102A54] text-white'
                          : 'text-[#102A54] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingBag
                          className={`h-3.5 w-3.5 ${
                            activeSection === 'buyers' ? 'text-[#D9C398]' : 'text-[#B58D45]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{copy.sections.buyersTab}</span>
                      </span>
                      {activeSection === 'buyers' && (
                        <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToWorkspace('producers')}
                      className={`mt-1 flex w-full items-center justify-between gap-2 px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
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
                        onClick={() => navigateToWorkspace('admin')}
                        className={`mt-1 flex w-full items-center justify-between gap-2 px-2.5 py-2.5 text-start text-xs font-medium transition-colors ${
                          activeSection === 'admin'
                            ? 'bg-[#B58D45] text-white'
                            : 'text-[#102A54] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.sections.adminTab}</span>
                        </span>
                        {activeSection === 'admin' && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Group 2: Quick Section Navigation */}
                  <div className="border-b border-[#E6DFD2] p-2">
                    <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#B58D45]">
                      {copy.menu.exploreTitle}
                    </p>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToStoreSection('collection')}
                      className="block w-full px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      {copy.nav.collection}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToStoreSection('custom-order')}
                      className="block w-full px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      {copy.menu.customOrders}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToStoreSection('community-trust')}
                      className="block w-full px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      {copy.menu.reviewsAndTrust}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToStoreSection('community-aid')}
                      className="block w-full px-2.5 py-2 text-start text-xs font-medium text-[#102A54] transition-colors hover:bg-[#FAF7F2]"
                    >
                      {copy.nav.aid}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToStoreSection('story')}
                      className="block w-full px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      {copy.nav.story}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setOptionsMenuOpen(false);
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block w-full px-2.5 py-2 text-start text-xs text-[#171717] transition-colors hover:bg-[#FAF7F2] hover:text-[#102A54]"
                    >
                      {copy.nav.contact}
                    </button>
                  </div>

                  {/* Group 3: Account & App Install */}
                  <div className="bg-[#FAF7F2]/60 p-2">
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
                        className="mb-1 flex w-full items-center gap-2 border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] transition-colors hover:border-[#B58D45]"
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
                        <div className="px-2.5 py-1.5 text-[11px] text-[#57534E]">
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
                          className="flex w-full items-center gap-2 border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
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
                          className="flex w-full items-center gap-2 px-2.5 py-2 text-start text-xs font-medium text-[#57534E] hover:bg-white hover:text-[#102A54]"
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
                        className="flex w-full items-center gap-2 border border-[#E6DFD2] bg-white px-2.5 py-2 text-start text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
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
          <div className="w-full max-w-sm border border-[#E6DFD2] bg-white p-6 shadow-xl">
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
              className="mt-5 w-full bg-[#102A54] py-2.5 text-xs font-semibold text-white hover:bg-[#183B75]"
            >
              {copy.pwa.iosClose}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
