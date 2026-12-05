import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { getLocalizedText } from '../lib/i18n';
import { Language, Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  lang: Language;
  copy: StoreCopy;
  onAddToCart: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
  className?: string;
}

export function ProductCard({
  product,
  lang,
  copy,
  onAddToCart,
  onInspectProduct,
  className = '',
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <article
      className={`group flex flex-col border border-[#E6DFD2] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 ${className}`}
    >
      {/* 4:3 Product Image Frame */}
      <button
        type="button"
        onClick={() => onInspectProduct(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6] text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
      >
        {!imgError ? (
          <img
            src={product.imageUrl}
            alt={getLocalizedText(product.name, lang)}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EFE6] p-6 text-center text-[#102A54]">
            <svg
              className="mb-3 h-10 w-10 text-[#B58D45]"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="24,4 44,24 24,44 4,24"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="text-sm font-medium">{getLocalizedText(product.name, lang)}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-medium text-[#B58D45]">
              {getLocalizedText(product.origin, lang)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{getLocalizedText(product.availability, lang)}</span>
          </div>

          <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#102A54]">
            <button
              type="button"
              onClick={() => onInspectProduct(product)}
              className="text-start transition-colors hover:text-[#183B75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
            >
              {getLocalizedText(product.name, lang)}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#57534E]">
            {getLocalizedText(product.craftNote, lang)}
          </p>
        </div>

        <div className="mt-6 border-t border-[#E6DFD2] pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-base font-semibold text-[#171717] tabular-nums">
              ${product.priceUsd.toLocaleString('en-US')}{' '}
              <span className="text-xs font-normal text-[#57534E]">
                {copy.catalog.usdSuffix}
              </span>
            </p>

            <button
              type="button"
              onClick={() => onInspectProduct(product)}
              className="text-xs font-medium text-[#57534E] underline decoration-[#E6DFD2] underline-offset-4 transition-colors hover:text-[#102A54] hover:decoration-[#102A54] whitespace-nowrap shrink-0"
            >
              {copy.catalog.viewDetails}
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54] ${
              justAdded
                ? 'bg-[#B58D45] text-white'
                : 'bg-[#102A54] text-white hover:bg-[#183B75]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{copy.catalog.addedNotice}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                <span>{copy.catalog.addToBag}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
