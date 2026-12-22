import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Plus,
  Share2,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { getLocalizedText, isRtlLanguage } from '../lib/i18n';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<number, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  const images = useMemo(() => {
    if (!product) return [];
    const extras = (product.galleryUrls ?? []).filter(
      (url) => typeof url === 'string' && url.trim().length >= 5 && url !== product.imageUrl
    );
    return [product.imageUrl, ...extras].filter(Boolean);
  }, [product]);

  useEffect(() => {
    setActiveIndex(0);
    setFailedUrls({});
    setCopiedLink(false);
  }, [product?.id]);

  if (!product) return null;

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeUrl = images[safeIndex] ?? product.imageUrl;
  const hasGallery = images.length > 1;
  const isRtl = isRtlLanguage(lang);
  const title = getLocalizedText(product.name, lang);

  const directUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(
          product.id
        )}`
      : `?product=${encodeURIComponent(product.id)}`;

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${title} — $${product.priceUsd.toLocaleString('en-US')} USD\n${directUrl}`
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(directUrl);
    } catch {
      const input = document.createElement('input');
      input.value = directUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: `${title} — $${product.priceUsd.toLocaleString('en-US')} USD`,
          url: directUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copying link only if needed
        return;
      }
    }
    await handleCopyLink();
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#E6DFD2] bg-white shadow-xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.modal.close}
          className="absolute top-3 end-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD2] bg-white/95 text-[#102A54] shadow-xs transition-colors hover:bg-[#FAF7F2]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Image / Multi-Photo Gallery Side */}
        <div className="flex flex-col bg-[#F4EFE6]">
          <div className="relative flex-1">
            {!failedUrls[safeIndex] ? (
              <img
                src={activeUrl}
                alt={`${title} - ${copy.modal.photoThumbnailLabel} ${safeIndex + 1}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedUrls((prev) => ({ ...prev, [safeIndex]: true }))
                }
                className="aspect-[4/3] h-full max-h-[420px] w-full object-cover md:max-h-none"
              />
            ) : (
              <div className="flex aspect-[4/3] h-full w-full items-center justify-center p-8 text-center text-[#102A54]">
                <span className="font-display text-xl font-semibold">{title}</span>
              </div>
            )}

            {hasGallery && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={copy.modal.prevPhoto}
                  className="absolute start-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102A54] shadow-sm transition-colors hover:bg-white"
                >
                  <PrevIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={copy.modal.nextPhoto}
                  className="absolute end-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102A54] shadow-sm transition-colors hover:bg-white"
                >
                  <NextIcon className="h-4 w-4" aria-hidden="true" />
                </button>

                <span
                  dir="ltr"
                  className="absolute bottom-3 end-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums"
                >
                  {safeIndex + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          {hasGallery && (
            <div className="flex gap-2 overflow-x-auto border-t border-[#E6DFD2] bg-[#FAF7F2] p-3">
              {images.map((url, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={`${idx}-${url.slice(-12)}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${copy.modal.photoThumbnailLabel} ${idx + 1}`}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-all ${
                      isActive
                        ? 'border-[#B4533C] ring-1 ring-[#B4533C]/40'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={url}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Details & Purchase Side */}
        <div className="flex flex-col justify-between p-5 sm:p-8">
          <div>
            <p className="text-xs font-medium text-[#B58D45]">
              {copy.catalog.categories[product.category]}
            </p>
            <h2
              id="product-modal-title"
              className="font-display mt-2 text-2xl font-semibold text-[#102A54]"
            >
              {title}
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
                  <dd className="text-end font-medium text-[#171717]">{product.artisanName}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.originLabel}</dt>
                <dd className="text-end font-medium text-[#171717]">
                  {getLocalizedText(product.origin, lang)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.materialLabel}</dt>
                <dd className="text-end font-medium text-[#171717]">
                  {getLocalizedText(product.material, lang)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.dimensionsLabel}</dt>
                <dd className="text-end font-medium text-[#171717] tabular-nums">
                  {getLocalizedText(product.dimensions, lang)}
                </dd>
              </div>
              {typeof product.stockCount === 'number' && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#57534E]">{copy.modal.stockLabel}</dt>
                  <dd className="text-end font-medium text-[#171717] tabular-nums">
                    {product.stockCount}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#57534E]">{copy.modal.availabilityLabel}</dt>
                <dd className="text-end font-medium text-[#102A54]">
                  {getLocalizedText(product.availability, lang)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B75]"
            >
              <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              <span>{copy.catalog.addToBag}</span>
            </button>

            {/* Direct Link & Share Actions */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#E6DFD2] bg-[#FAF7F2] px-2.5 py-2 text-[11px] font-semibold text-[#102A54] transition-colors hover:border-[#102A54]"
              >
                {copiedLink ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#B4533C]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#B58D45]" aria-hidden="true" />
                )}
                <span className="truncate">
                  {copiedLink ? copy.modal.linkCopiedNotice : copy.modal.copyLinkButton}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#E6DFD2] bg-white px-2.5 py-2 text-[11px] font-semibold text-[#102A54] transition-colors hover:border-[#102A54]"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0 text-[#B58D45]" aria-hidden="true" />
                <span className="truncate">{copy.modal.shareButton}</span>
              </button>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#E6DFD2] bg-white px-2.5 py-2 text-[11px] font-semibold text-[#102A54] transition-colors hover:border-[#102A54]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#B58D45]" aria-hidden="true" />
                <span className="truncate">{copy.modal.shareWhatsappButton}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
