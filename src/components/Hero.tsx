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
    <section id="top" className="border-b border-[#E6DFD2] bg-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between border border-[#E6DFD2] bg-white p-7 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#B58D45]">
                {copy.hero.kicker}
              </p>

              <h1
                className="font-display mt-4 text-[clamp(2.15rem,3.6vw,3.35rem)] font-semibold leading-[1.15] tracking-tight text-[#102A54]"
                style={{ textWrap: 'balance' }}
              >
                {copy.hero.headline}
              </h1>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#57534E]">
                {copy.hero.subheadline}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E6DFD2] pt-6">
              <a
                href="#collection"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#183B75] whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowIcon className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenProducers}
                className="inline-flex min-h-[44px] items-center border border-[#E6DFD2] bg-[#FAF7F2] px-4 py-2.5 text-sm font-medium text-[#102A54] transition-colors duration-150 hover:border-[#B58D45] whitespace-nowrap shrink-0"
              >
                {copy.hero.ctaProducer}
              </button>
            </div>
          </div>

          {/* Gallery Showcase Image Column */}
          <div className="relative overflow-hidden border border-[#E6DFD2] bg-[#F4EFE6] lg:col-span-7">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt={copy.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#102A54] via-[#183B75] to-[#102A54] p-8 text-center text-[#FAF7F2] lg:aspect-auto lg:h-full">
                <p className="font-display text-2xl font-semibold">{copy.brandName}</p>
                <p className="mt-2 max-w-md text-sm text-[#D9C398]">{copy.hero.kicker}</p>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Provenance Strip */}
        <div className="mt-8 grid grid-cols-2 border border-[#E6DFD2] bg-white sm:grid-cols-4">
          {copy.hero.provenance.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-5 ${
                idx > 0 ? 'border-t border-[#E6DFD2] sm:border-t-0 sm:border-s' : ''
              }`}
            >
              <p className="font-display text-2xl font-semibold text-[#102A54] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#57534E]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
