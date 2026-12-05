import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { getLocalizedText } from '../lib/i18n';
import { CartItem, Language } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  copy: StoreCopy;
  items: CartItem[];
  subtotalUsd: number;
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const FREE_SHIPPING_THRESHOLD_USD = 500;

export function CartDrawer({
  isOpen,
  lang,
  copy,
  items,
  subtotalUsd,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - subtotalUsd);
  const freeShippingUnlocked = subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-s border-[#E6DFD2] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E6DFD2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#102A54]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-semibold text-[#102A54]"
            >
              {copy.cart.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.cart.closeCart}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E6DFD2] text-[#102A54] transition-colors hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-[#102A54]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center border border-[#E6DFD2] bg-[#FAF7F2] text-[#B58D45]">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-base font-semibold text-[#102A54]">
              {copy.cart.emptyTitle}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
              {copy.cart.emptyText}
            </p>
            <a
              href="#collection"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center bg-[#102A54] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#183B75]"
            >
              {copy.cart.browseAction}
            </a>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress Strip */}
            <div className="border-b border-[#E6DFD2] bg-[#FAF7F2] px-6 py-3">
              <p className="text-xs font-medium text-[#102A54]">
                {freeShippingUnlocked
                  ? copy.cart.freeShippingUnlocked
                  : copy.cart.freeShippingRemaining.replace(
                      '${amount}',
                      remainingForFreeShipping.toLocaleString('en-US')
                    )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden bg-[#E6DFD2]">
                <div
                  className="h-full bg-[#B58D45] transition-transform duration-200 origin-left"
                  style={{
                    width: `${Math.min(100, (subtotalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Itemized List */}
            <ul className="flex-1 divide-y divide-[#E6DFD2] overflow-y-auto px-6">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <img
                    src={product.imageUrl}
                    alt={getLocalizedText(product.name, lang)}
                    referrerPolicy="no-referrer"
                    className="h-20 w-24 shrink-0 border border-[#E6DFD2] bg-[#F4EFE6] object-cover"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold leading-snug text-[#102A54]">
                          {getLocalizedText(product.name, lang)}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`${copy.cart.remove} ${getLocalizedText(product.name, lang)}`}
                          className="p-1 text-[#57534E] transition-colors hover:text-[#102A54]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {getLocalizedText(product.origin, lang)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E6DFD2] bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#102A54] transition-colors hover:bg-[#F4EFE6]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-semibold text-[#171717] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#102A54] transition-colors hover:bg-[#F4EFE6]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#171717] tabular-nums">
                        ${(product.priceUsd * quantity).toLocaleString('en-US')}{' '}
                        <span className="text-[11px] font-normal text-[#57534E]">
                          {copy.catalog.usdSuffix}
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer Totals & Checkout CTA */}
            <div className="border-t border-[#E6DFD2] bg-[#FAF7F2] px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#57534E]">
                  {copy.cart.subtotal}
                </span>
                <span className="text-xl font-semibold text-[#102A54] tabular-nums">
                  ${subtotalUsd.toLocaleString('en-US')}{' '}
                  <span className="text-xs font-normal text-[#57534E]">
                    {copy.catalog.usdSuffix}
                  </span>
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#57534E]">{copy.cart.shippingNote}</p>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B75] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A54]"
              >
                {copy.cart.proceedCheckout}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
