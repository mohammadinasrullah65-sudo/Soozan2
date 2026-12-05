import { FormEvent, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Plane,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { signInWithGoogle } from '../lib/firebase';
import { createOrderRecord } from '../lib/firestoreStore';
import { getLocalizedText, isRtlLanguage } from '../lib/i18n';
import {
  CartItem,
  CheckoutFormData,
  Language,
  OrderConfirmation,
  PaymentMethodId,
  ShippingMethodId,
  StoreSettings,
} from '../types/store';
import { FREE_SHIPPING_THRESHOLD_USD } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  lang: Language;
  copy: StoreCopy;
  user: User | null;
  storeSettings: StoreSettings;
  items: CartItem[];
  subtotalUsd: number;
  onClose: () => void;
  onBackToBag: () => void;
  onOrderConfirmed: (confirmation: OrderConfirmation) => void;
}

export function CheckoutModal({
  isOpen,
  lang,
  copy,
  user,
  storeSettings,
  items,
  subtotalUsd,
  onClose,
  onBackToBag,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: user?.displayName ?? '',
    email: user?.email ?? '',
    whatsapp: '',
    country: copy.checkout.countries[0],
    postalAddress: '',
    shippingMethod: 'dhl_express',
    paymentMethod: 'whatsapp_deposit',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!copy.checkout.countries.includes(formData.country)) {
      setFormData((prev) => ({ ...prev, country: copy.checkout.countries[0] }));
    }
  }, [copy.checkout.countries, formData.country]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  if (!isOpen) return null;

  const isFreeShipping = subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD;
  const selectedShippingOption = copy.checkout.shippingOptions[formData.shippingMethod];
  const shippingUsd =
    formData.shippingMethod === 'dhl_express' && isFreeShipping
      ? 0
      : selectedShippingOption.feeUsd;
  const totalUsd = subtotalUsd + shippingUsd;

  const BackIcon = isRtlLanguage(lang) ? ArrowRight : ArrowLeft;
  const managerDigits = storeSettings.managerWhatsapp.replace(/[^0-9]/g, '');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user) return;

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.whatsapp.trim() ||
      !formData.country.trim() ||
      !formData.postalAddress.trim()
    ) {
      setErrorMessage(copy.checkout.validationError);
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      const orderNumber = `SZN-${Math.floor(10000 + Math.random() * 90000)}`;
      await createOrderRecord({
        orderNumber,
        buyerUid: user.uid,
        fullName: formData.fullName,
        email: formData.email,
        whatsapp: formData.whatsapp,
        country: formData.country,
        postalAddress: formData.postalAddress,
        shippingMethod: formData.shippingMethod,
        paymentMethod: formData.paymentMethod,
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          nameEn: product.name.en,
          nameFa: product.name.fa,
          priceUsd: product.priceUsd,
          quantity,
          producerUid: product.producerUid ?? '',
        })),
        subtotalUsd,
        shippingUsd,
        totalUsd,
      });

      const newConfirmation: OrderConfirmation = {
        orderNumber,
        createdAt: new Date().toISOString(),
        customer: { ...formData },
        items: [...items],
        subtotalUsd,
        shippingUsd,
        totalUsd,
      };

      setConfirmation(newConfirmation);
      onOrderConfirmed(newConfirmation);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : copy.checkout.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseAfterConfirmation = () => {
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={confirmation ? handleCloseAfterConfirmation : onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#E6DFD2] bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={confirmation ? handleCloseAfterConfirmation : onClose}
          aria-label={copy.modal.close}
          className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#E6DFD2] bg-white text-[#102A54] transition-colors hover:bg-[#FAF7F2]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {confirmation ? (
          /* Order Confirmation State */
          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-2xl">
              <div className="flex items-center gap-3 text-[#102A54]">
                <CheckCircle2 className="h-7 w-7 text-[#B58D45]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-wider text-[#B58D45]">
                  {copy.checkout.confirmation.kicker}
                </p>
              </div>

              <h2
                id="checkout-modal-title"
                className="font-display mt-3 text-3xl font-semibold text-[#102A54]"
              >
                {copy.checkout.confirmation.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {copy.checkout.confirmation.message}
              </p>

              {/* Receipt Summary */}
              <div className="mt-8 border border-[#E6DFD2] bg-[#FAF7F2] p-6">
                <dl className="grid grid-cols-1 gap-4 border-b border-[#E6DFD2] pb-5 text-sm sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-[#57534E]">
                      {copy.checkout.confirmation.orderNumberLabel}
                    </dt>
                    <dd className="mt-1 font-semibold text-[#102A54] tabular-nums">
                      {confirmation.orderNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">
                      {copy.checkout.confirmation.destinationLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171717]">
                      {confirmation.customer.country}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">
                      {copy.checkout.confirmation.carrierLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171717]">
                      {copy.checkout.shippingOptions[confirmation.customer.shippingMethod].name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">
                      {copy.checkout.confirmation.managerContactLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#102A54] tabular-nums" dir="ltr">
                      {storeSettings.managerWhatsapp}
                    </dd>
                  </div>
                </dl>

                <ul className="divide-y divide-[#E6DFD2] py-2 text-sm">
                  {confirmation.items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <span className="text-[#171717]">
                        {getLocalizedText(product.name, lang)}{' '}
                        <span className="text-[#57534E] tabular-nums">× {quantity}</span>
                      </span>
                      <span className="font-medium text-[#171717] tabular-nums">
                        ${(product.priceUsd * quantity).toLocaleString('en-US')}{' '}
                        {copy.catalog.usdSuffix}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#E6DFD2] pt-4 text-sm">
                  <div className="flex justify-between text-[#57534E]">
                    <span>{copy.checkout.shippingLabel}</span>
                    <span className="tabular-nums">
                      {confirmation.shippingUsd === 0
                        ? copy.checkout.freeLabel
                        : `$${confirmation.shippingUsd} ${copy.catalog.usdSuffix}`}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-base font-semibold text-[#102A54]">
                    <span>{copy.checkout.totalLabel}</span>
                    <span className="tabular-nums">
                      ${confirmation.totalUsd.toLocaleString('en-US')} {copy.catalog.usdSuffix}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${managerDigits}?text=${encodeURIComponent(
                    `Hello Soozan Manager, my Order Reference is ${confirmation.orderNumber} (${confirmation.customer.fullName}, Total $${confirmation.totalUsd} USD).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#102A54] bg-white px-5 py-2.5 text-sm font-medium text-[#102A54] transition-colors hover:bg-[#FAF7F2]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                  <span>{copy.checkout.confirmation.whatsappFollowup}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCloseAfterConfirmation}
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#102A54] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#183B75]"
                >
                  {copy.checkout.confirmation.continueShopping}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* International Checkout Form */
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Form Column */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <button
                type="button"
                onClick={onBackToBag}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#102A54]"
              >
                <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.checkout.backToBag}</span>
              </button>

              <h2
                id="checkout-modal-title"
                className="font-display mt-3 text-2xl font-semibold text-[#102A54] sm:text-3xl"
              >
                {copy.checkout.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#57534E]">{copy.checkout.subtitle}</p>

              {/* Manager Payment Instructions Banner */}
              <div className="mt-4 border border-[#E6DFD2] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#57534E]">
                {isRtlLanguage(lang)
                  ? storeSettings.paymentInstructionsFa
                  : storeSettings.paymentInstructionsEn}
              </div>

              {!user ? (
                <div className="mt-6 border border-[#E6DFD2] bg-[#FAF7F2] p-6">
                  <h3 className="text-base font-semibold text-[#102A54]">
                    {copy.checkout.authNoticeTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    {copy.checkout.authNoticeText}
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center bg-[#102A54] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#183B75]"
                  >
                    {copy.checkout.authButton}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-fullname"
                      className="block text-xs font-medium text-[#102A54]"
                    >
                      {copy.checkout.fullNameLabel}
                    </label>
                    <input
                      id="checkout-fullname"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={copy.checkout.fullNamePlaceholder}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#A8A29E] focus:border-[#102A54] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-xs font-medium text-[#102A54]"
                      >
                        {copy.checkout.emailLabel}
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={copy.checkout.emailPlaceholder}
                        className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#A8A29E] focus:border-[#102A54] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-whatsapp"
                        className="block text-xs font-medium text-[#102A54]"
                      >
                        {copy.checkout.whatsappLabel}
                      </label>
                      <input
                        id="checkout-whatsapp"
                        type="tel"
                        dir="ltr"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder={copy.checkout.whatsappPlaceholder}
                        className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#A8A29E] focus:border-[#102A54] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-country"
                      className="block text-xs font-medium text-[#102A54]"
                    >
                      {copy.checkout.countryLabel}
                    </label>
                    <select
                      id="checkout-country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#102A54] focus:outline-none"
                    >
                      {copy.checkout.countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-medium text-[#102A54]"
                    >
                      {copy.checkout.addressLabel}
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={formData.postalAddress}
                      onChange={(e) => setFormData({ ...formData, postalAddress: e.target.value })}
                      placeholder={copy.checkout.addressPlaceholder}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm text-[#171717] placeholder:text-[#A8A29E] focus:border-[#102A54] focus:outline-none"
                    />
                  </div>

                  {/* Payment Coordination Method */}
                  <fieldset>
                    <legend className="block text-xs font-medium text-[#102A54]">
                      {copy.checkout.paymentMethodLabel}
                    </legend>
                    <div className="mt-2 space-y-2">
                      {(['whatsapp_deposit', 'direct_transfer'] as PaymentMethodId[]).map(
                        (payId) => {
                          const opt = copy.checkout.paymentOptions[payId];
                          const active = formData.paymentMethod === payId;
                          return (
                            <label
                              key={payId}
                              className={`flex cursor-pointer items-start gap-3 border p-3 transition-colors ${
                                active
                                  ? 'border-[#102A54] bg-[#FAF7F2]'
                                  : 'border-[#E6DFD2] bg-white'
                              }`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                value={payId}
                                checked={active}
                                onChange={() =>
                                  setFormData({ ...formData, paymentMethod: payId })
                                }
                                className="mt-1 accent-[#102A54]"
                              />
                              <div>
                                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#102A54]">
                                  <CreditCard
                                    className="h-3.5 w-3.5 text-[#B58D45]"
                                    aria-hidden="true"
                                  />
                                  {opt.name}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-[#57534E]">
                                  {opt.detail}
                                </span>
                              </div>
                            </label>
                          );
                        }
                      )}
                    </div>
                  </fieldset>

                  {/* International Shipping Method */}
                  <fieldset>
                    <legend className="block text-xs font-medium text-[#102A54]">
                      {copy.checkout.shippingMethodLabel}
                    </legend>
                    <div className="mt-2 space-y-2">
                      {(['dhl_express', 'air_freight'] as ShippingMethodId[]).map((methodId) => {
                        const opt = copy.checkout.shippingOptions[methodId];
                        const active = formData.shippingMethod === methodId;
                        const displayedFee =
                          methodId === 'dhl_express' && isFreeShipping
                            ? copy.checkout.freeLabel
                            : `$${opt.feeUsd} ${copy.catalog.usdSuffix}`;

                        return (
                          <label
                            key={methodId}
                            className={`flex cursor-pointer items-start justify-between gap-4 border p-3 transition-colors ${
                              active
                                ? 'border-[#102A54] bg-[#FAF7F2]'
                                : 'border-[#E6DFD2] bg-white hover:border-[#B58D45]'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="radio"
                                name="shippingMethod"
                                value={methodId}
                                checked={active}
                                onChange={() =>
                                  setFormData({ ...formData, shippingMethod: methodId })
                                }
                                className="mt-1 accent-[#102A54]"
                              />
                              <div>
                                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#102A54]">
                                  <Plane className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                                  {opt.name}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-[#57534E]">
                                  {opt.eta}
                                </span>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-[#102A54] tabular-nums whitespace-nowrap">
                              {displayedFee}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B75] disabled:opacity-60"
                  >
                    {submitting ? copy.checkout.submitting : copy.checkout.submitOrder}
                  </button>
                </form>
              )}
            </div>

            {/* Summary Column */}
            <aside className="border-t border-[#E6DFD2] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5 lg:border-s lg:border-t-0">
              <h3 className="font-display text-xl font-semibold text-[#102A54]">
                {copy.checkout.orderSummary}
              </h3>

              <ul className="mt-5 divide-y divide-[#E6DFD2] border-y border-[#E6DFD2]">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={product.imageUrl}
                        alt={getLocalizedText(product.name, lang)}
                        referrerPolicy="no-referrer"
                        className="h-12 w-14 shrink-0 border border-[#E6DFD2] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#102A54]">
                          {getLocalizedText(product.name, lang)}
                        </p>
                        <p className="text-xs text-[#57534E] tabular-nums">× {quantity}</p>
                      </div>
                    </div>
                    <p className="shrink-0 text-xs font-semibold text-[#171717] tabular-nums">
                      ${(product.priceUsd * quantity).toLocaleString('en-US')}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#57534E]">
                  <dt>{copy.checkout.subtotalLabel}</dt>
                  <dd className="font-medium text-[#171717] tabular-nums">
                    ${subtotalUsd.toLocaleString('en-US')} {copy.catalog.usdSuffix}
                  </dd>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <dt>{copy.checkout.shippingLabel}</dt>
                  <dd className="font-medium text-[#171717] tabular-nums">
                    {shippingUsd === 0
                      ? copy.checkout.freeLabel
                      : `$${shippingUsd} ${copy.catalog.usdSuffix}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E6DFD2] pt-3 text-base font-semibold text-[#102A54]">
                  <dt>{copy.checkout.totalLabel}</dt>
                  <dd className="tabular-nums">
                    ${totalUsd.toLocaleString('en-US')} {copy.catalog.usdSuffix}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
