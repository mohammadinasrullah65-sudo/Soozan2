import { useState } from 'react';
import { ArrowDownLeft, ArrowDownRight } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { isRtlLanguage } from '../lib/i18n';
import { Language } from '../types/store';

interface HeroProps {
  lang: Language;
  copy: StoreCopy;
  onOpenProducers: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_soozan_atelier_1796371360403.jpg';

export function Hero({ lang, copy, onOpenProducers }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const ArrowIcon = isRtlLanguage(lang) ? ArrowDownLeft : ArrowDownRight;

  return (
    <section id="top" className="bg-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-3 sm:px-6 sm:pb-10 sm:pt-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Gallery Showcase Image Column (shown first on mobile to preserve signature opening image compactly) */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E6DFD2] bg-[#F4EFE6] lg:order-2 lg:col-span-7">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt={copy.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[16/9] w-full object-cover sm:aspect-[16/10] lg:aspect-auto lg:h-full"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-[#102A54] via-[#183B75] to-[#102A54] p-6 text-center text-[#FAF7F2] lg:aspect-auto lg:h-full">
                <p className="font-display text-2xl font-semibold">{copy.brandName}</p>
                <p className="mt-2 max-w-md text-sm text-[#D9C398]">{copy.hero.kicker}</p>
              </div>
            )}
          </div>

          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8 lg:order-1 lg:col-span-5 lg:p-10">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#B58D45] sm:text-xs">
                {copy.hero.kicker}
              </p>

              <h1
                className="font-display mt-2 text-[clamp(1.45rem,3.4vw,2.95rem)] font-semibold leading-[1.2] tracking-tight text-[#102A54] sm:mt-3"
                style={{ textWrap: 'balance' }}
              >
                {copy.hero.headline}
              </h1>

              <p className="mt-2.5 hidden text-sm leading-[1.7] text-[#57534E] sm:mt-4 sm:block sm:text-[15px]">
                {copy.hero.subheadline}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#F0EAE0] pt-4 sm:mt-6 sm:gap-3 sm:pt-5">
              <a
                href="#collection"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#102A54] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#183B75] whitespace-nowrap shrink-0 sm:min-h-[44px] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowIcon className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenProducers}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-[#E6DFD2] bg-[#FAF7F2] px-3.5 py-2 text-xs font-medium text-[#102A54] transition-colors duration-150 hover:border-[#B58D45] whitespace-nowrap shrink-0 sm:min-h-[44px] sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {copy.hero.ctaProducer}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Provenance Strip (hidden on tiny mobile so products appear fast) */}
        <div className="mt-6 hidden grid-cols-2 overflow-hidden rounded-2xl border border-[#E6DFD2] bg-white sm:grid sm:grid-cols-4 lg:mt-8">
          {copy.hero.provenance.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 ${
                idx > 0 ? 'border-s border-[#E6DFD2]' : ''
              }`}
            >
              <p className="font-display text-xl font-semibold text-[#102A54] tabular-nums sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#57534E]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
