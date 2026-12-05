import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { getLocalizedText } from '../lib/i18n';
import { Language, Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  copy: StoreCopy;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({
  product,
  lang,
  copy,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#E6DFD2] bg-white md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.modal.close}
          className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#E6DFD2] bg-white/95 text-[#102A54] transition-colors hover:bg-[#FAF7F2]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Image Side */}
        <div className="bg-[#F4EFE6]">
          {!imgError ? (
            <img
              src={product.imageUrl}
              alt={getLocalizedText(product.name, lang)}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] h-full w-full items-center justify-center p-8 text-center text-[#102A54]">
              <span className="font-display text-xl font-semibold">
                {getLocalizedText(product.name, lang)}
              </span>
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module Side */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-[#B58D45]">
              {copy.catalog.categories[product.category]}
            </p>
            <h2
              id="product-modal-title"
              className="font-display mt-2 text-2xl font-semibold text-[#102A54]"
            >
              {getLocalizedText(product.name, lang)}
            </h2>

            <p className="mt-3 text-xl font-semibold text-[#171717] tabular-nums">
              ${product.priceUsd.toLocaleString('en-US')}{' '}
              <span className="text-xs font-normal text-[#57534E]">
                {copy.catalog.usdSuffix}
              </span>
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              {getLocalizedText(product.fullStory, lang)}
            </p>

            <dl className="mt-6 divide-y divide-[#E6DFD2] border-y border-[#E6DFD2] text-sm">
              {product.artisanName && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">{copy.modal.artisanLabel}</dt>
                  <dd className="font-medium text-[#171717] text-end">{product.artisanName}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.originLabel}</dt>
                <dd className="font-medium text-[#171717] text-end">
                  {getLocalizedText(product.origin, lang)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.materialLabel}</dt>
                <dd className="font-medium text-[#171717] text-end">
                  {getLocalizedText(product.material, lang)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.dimensionsLabel}</dt>
                <dd className="font-medium text-[#171717] tabular-nums text-end">
                  {getLocalizedText(product.dimensions, lang)}
                </dd>
              </div>
              {typeof product.stockCount === 'number' && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">{copy.modal.stockLabel}</dt>
                  <dd className="font-medium text-[#171717] tabular-nums text-end">
                    {product.stockCount}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.availabilityLabel}</dt>
                <dd className="font-medium text-[#102A54] text-end">
                  {getLocalizedText(product.availability, lang)}
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B75]"
          >
            <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
            <span>{copy.catalog.addToBag}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
