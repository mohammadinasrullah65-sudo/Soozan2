import { Package, X } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { isRtlLanguage } from '../lib/i18n';
import { Language, OrderRecord } from '../types/store';

interface BuyerOrdersModalProps {
  isOpen: boolean;
  lang: Language;
  copy: StoreCopy;
  orders: OrderRecord[];
  onClose: () => void;
}

export function BuyerOrdersModal({
  isOpen,
  lang,
  copy,
  orders,
  onClose,
}: BuyerOrdersModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="buyer-orders-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#E6DFD2] bg-white p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6DFD2] pb-4">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#B58D45]" aria-hidden="true" />
            <h2
              id="buyer-orders-title"
              className="font-display text-2xl font-semibold text-[#102A54]"
            >
              {copy.buyerOrders.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.buyerOrders.close}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E6DFD2] text-[#102A54] hover:bg-[#FAF7F2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#57534E]">{copy.buyerOrders.empty}</p>
        ) : (
          <ul className="mt-6 space-y-5">
            {orders.map((order) => (
              <li key={order.id} className="border border-[#E6DFD2] bg-[#FAF7F2] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E6DFD2] pb-3">
                  <div>
                    <p className="text-sm font-semibold text-[#102A54] tabular-nums">
                      {order.orderNumber}
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E]">{order.country}</p>
                  </div>
                  <p className="text-base font-semibold text-[#171717] tabular-nums">
                    ${order.totalUsd.toLocaleString('en-US')} {copy.catalog.usdSuffix}
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <p className="text-[#57534E]">
                    <span className="font-semibold text-[#102A54]">
                      {copy.checkout.confirmation.paymentMethodLabel}:{' '}
                    </span>
                    {copy.checkout.paymentOptions[order.paymentMethod]?.shortName ??
                      order.paymentMethod}
                  </p>
                  <p className="text-[#57534E]">
                    <span className="font-semibold text-[#102A54]">
                      {copy.checkout.shippingLabel}:{' '}
                    </span>
                    {order.shippingUsd > 0
                      ? `$${order.shippingUsd.toLocaleString('en-US')} ${copy.catalog.usdSuffix}`
                      : copy.checkout.shippingQuotedLabel}
                  </p>
                  <p className="text-[#57534E]">
                    <span className="font-semibold text-[#102A54]">
                      {copy.adminPortal.paymentStatusLabel}:{' '}
                    </span>
                    {copy.adminPortal.paymentStatuses[order.paymentStatus]}
                  </p>
                  <p className="text-[#57534E]">
                    <span className="font-semibold text-[#102A54]">
                      {copy.adminPortal.shippingStatusLabel}:{' '}
                    </span>
                    {copy.adminPortal.shippingStatuses[order.shippingStatus]}
                  </p>
                </div>

                {order.trackingCode && (
                  <p className="mt-2 text-xs font-medium text-[#102A54] tabular-nums">
                    {copy.buyerOrders.trackingLabel}: {order.trackingCode}
                  </p>
                )}

                <ul className="mt-3 divide-y divide-[#E6DFD2] border-t border-[#E6DFD2] text-xs">
                  {order.items.map((item, i) => (
                    <li key={`${item.productId}-${i}`} className="flex justify-between py-2">
                      <span>
                        {isRtlLanguage(lang) ? item.nameFa : item.nameEn} × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium">
                        ${(item.priceUsd * item.quantity).toLocaleString('en-US')}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
