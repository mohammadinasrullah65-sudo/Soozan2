import { Globe, ShoppingBag } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { BRAND_LOGO_URL } from '../lib/firebase';
import { ActiveSection, Language } from '../types/store';

interface HeaderProps {
  lang: Language;
  copy: StoreCopy;
  cartCount: number;
  onToggleLanguage: () => void;
  onOpenCart: () => void;
  onSelectSection: (section: ActiveSection) => void;
}

export function Header({
  lang,
  copy,
  cartCount,
  onToggleLanguage,
  onOpenCart,
  onSelectSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD2] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo + Wordmark */}
        <a
          href="#top"
          onClick={() => onSelectSection('buyers')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102A54]"
        >
          <img
            src={BRAND_LOGO_URL}
            alt={copy.brandName}
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full border border-[#E6DFD2] bg-[#FAF7F2] object-cover"
          />
          <span className="font-display text-2xl font-semibold tracking-tight text-[#102A54]">
            {copy.brandName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}
          className="hidden items-center gap-7 text-sm font-medium text-[#57534E] md:flex"
        >
          <a
            href="#collection"
            onClick={() => onSelectSection('buyers')}
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
          >
            {copy.nav.collection}
          </a>
          <button
            type="button"
            onClick={() => {
              onSelectSection('producers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
          >
            {copy.nav.producers}
          </button>
          <a
            href="#story"
            onClick={() => onSelectSection('buyers')}
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
          >
            {copy.nav.story}
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#102A54]"
          >
            {copy.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Language Switcher & Shopping Bag */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'en' ? 'Switch language to Persian' : 'تغییر زبان به انگلیسی'}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E6DFD2] bg-[#FAF7F2] px-3 py-2 text-xs font-medium text-[#102A54] transition-colors duration-150 hover:border-[#B58D45] hover:bg-[#F4EFE6] whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
            <span>{copy.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 bg-[#102A54] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#183B75] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
            <span>{copy.bagButton}</span>
            <span className="tabular-nums text-[#D9C398]">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
