import { useState } from 'react';
import { Check, Heart, Plus } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { getLocalizedText } from '../lib/i18n';
import { Language, Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  lang: Language;
  copy: StoreCopy;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
  className?: string;
}

export function ProductCard({
  product,
  lang,
  copy,
  isFavorite = false,
  onToggleFavorite,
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
      className={`group flex flex-col rounded-2xl border border-[#E6DFD2] bg-white p-2 shadow-[0_1px_3px_rgba(16,42,84,0.04)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#D6C9B4] hover:shadow-md sm:p-2.5 ${className}`}
    >
      {/* Inner Rounded Product Image Frame matching mockup */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F4EFE6]">
        <button
          type="button"
          onClick={() => onInspectProduct(product)}
          className="block h-full w-full text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#102A54]"
        >
          {!imgError ? (
            <img
              src={product.imageUrl}
              alt={getLocalizedText(product.name, lang)}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EFE6] p-4 text-center text-[#102A54]">
              <svg
                className="mb-2 h-8 w-8 text-[#B58D45]"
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
              <span className="line-clamp-2 text-xs font-medium">
                {getLocalizedText(product.name, lang)}
              </span>
            </div>
          )}
        </button>

        {/* Favorite Heart Button (local-only, zero login/Firestore cost) */}
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? copy.catalog.favoriteRemove : copy.catalog.favoriteAdd}
            className="absolute end-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DFD2]/90 bg-white/95 shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isFavorite
                  ? 'fill-[#B4533C] text-[#B4533C]'
                  : 'text-[#102A54]/75 hover:text-[#B4533C]'
              }`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Minimal Clean Card Text matching mockup (honest USD pricing, no fake badges/ratings) */}
      <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-2.5 sm:px-1.5 sm:pb-1.5 sm:pt-3">
        <h3 className="text-[13px] font-bold leading-snug text-[#102A54] sm:text-[15px]">
          <button
            type="button"
            onClick={() => onInspectProduct(product)}
            className="block w-full truncate text-start transition-colors hover:text-[#183B75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
          >
            {getLocalizedText(product.name, lang)}
          </button>
        </h3>

        <div className="mt-1.5 flex items-center justify-between gap-2 sm:mt-2">
          <p className="truncate text-[13px] font-semibold text-[#171717] tabular-nums sm:text-[15px]">
            ${product.priceUsd.toLocaleString('en-US')}{' '}
            <span className="text-[11px] font-normal text-[#57534E]">
              {copy.catalog.usdSuffix}
            </span>
          </p>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={justAdded ? copy.catalog.addedNotice : copy.catalog.addToBag}
            title={justAdded ? copy.catalog.addedNotice : copy.catalog.addToBag}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54] sm:h-9 sm:w-auto sm:gap-1.5 sm:rounded-xl sm:px-3 ${
              justAdded
                ? 'bg-[#B58D45] text-white'
                : 'bg-[#102A54] text-white hover:bg-[#183B75]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span className="hidden text-xs font-semibold sm:inline">
                  {copy.catalog.addedNotice}
                </span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                <span className="hidden text-xs font-semibold sm:inline">
                  {copy.catalog.addShort}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
