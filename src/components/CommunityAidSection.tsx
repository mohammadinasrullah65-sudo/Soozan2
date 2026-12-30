import { useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  HandHeart,
  HeartHandshake,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { AntiScamNotice } from './AntiScamNotice';
import { DEFAULT_HESABPAY_NUMBER } from '../lib/firebase';
import { StoreSettings } from '../types/store';

interface CommunityAidSectionProps {
  copy: StoreCopy;
  storeSettings: StoreSettings;
}

const PRESET_AMOUNTS_USD = [10, 25, 50, 100];

export function CommunityAidSection({ copy, storeSettings }: CommunityAidSectionProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(25);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [showMethodCards, setShowMethodCards] = useState(false);

  const hesabPayNumber = storeSettings.hesabPayNumber?.trim() || DEFAULT_HESABPAY_NUMBER;
  const managerDigits = storeSettings.managerWhatsapp.replace(/[^0-9]/g, '');

  const activeAmount = customAmount.trim()
    ? Number(customAmount.trim())
    : selectedPreset;
  const hasValidAmount =
    typeof activeAmount === 'number' && Number.isFinite(activeAmount) && activeAmount > 0;

  const whatsappText = hasValidAmount
    ? `${copy.communityAid.whatsappMessagePrefix} $${activeAmount} USD ${copy.communityAid.optionalAmountLabel}`
    : copy.communityAid.whatsappMessageGeneral;

  const whatsappUrl = `https://wa.me/${managerDigits}?text=${encodeURIComponent(whatsappText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hesabPayNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = hesabPayNumber;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="community-aid"
      className="border-t border-[#E6DFD2] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-[#B58D45]">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider">
              {copy.communityAid.kicker}
            </p>
          </div>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[#102A54] sm:text-4xl">
            {copy.communityAid.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {copy.communityAid.subtitle}
          </p>
        </div>

        {/* Impact Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.communityAid.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="border border-[#E6DFD2] bg-[#FAF7F2] p-6"
            >
              <HandHeart className="h-5 w-5 text-[#B58D45]" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-[#102A54]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Clear Anti-Scam Notice before HesabPay & WhatsApp boxes */}
        <AntiScamNotice
          copy={copy}
          storeSettings={storeSettings}
          className="mt-8"
        />

        {/* Optional Contribution Selector + Official HesabPay Box */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#102A54]">
              {copy.communityAid.amountTitle}
            </h3>
            <p className="mt-1.5 text-xs text-[#57534E]">
              {copy.communityAid.anyAmountHint}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {PRESET_AMOUNTS_USD.map((amt) => {
                const active = !customAmount.trim() && selectedPreset === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(amt);
                      setCustomAmount('');
                    }}
                    className={`min-h-[44px] min-w-[76px] border px-4 py-2 text-sm font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-[#102A54] bg-[#102A54] text-white'
                        : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                    }`}
                  >
                    ${amt}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 max-w-xs">
              <label
                htmlFor="aid-custom-amount"
                className="block text-xs font-medium text-[#102A54]"
              >
                {copy.communityAid.customAmountLabel}
              </label>
              <input
                id="aid-custom-amount"
                type="number"
                min="1"
                step="1"
                dir="ltr"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  if (e.target.value.trim()) {
                    setSelectedPreset(null);
                  }
                }}
                placeholder={copy.communityAid.customAmountPlaceholder}
                className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm text-[#171717] tabular-nums focus:border-[#102A54] focus:outline-none"
              />
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] items-center gap-2 bg-[#102A54] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#183B75]"
            >
              <MessageCircle className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              <span>{copy.communityAid.whatsappButton}</span>
            </a>
          </div>

          <div className="flex flex-col justify-between border border-[#B58D45]/60 bg-[#102A54] p-6 text-[#FAF7F2] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-[#D9C398]">
                <Wallet className="h-4 w-4" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-wider">
                  {copy.communityAid.accountLabel}
                </p>
              </div>
              <p
                dir="ltr"
                className="mt-3 text-3xl font-bold tracking-wider text-white tabular-nums sm:text-4xl"
              >
                {hesabPayNumber}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#E6DFD2]/90">
                {copy.communityAid.hesabPaySubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#D9C398] bg-[#183B75] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E478A]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              )}
              <span>
                {copied ? copy.communityAid.copiedNotice : copy.communityAid.copyButton}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Aid Guide Button & 3 Contribution Methods */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#102A54]">
                {copy.communityAid.methodsTitle}
              </h3>
              <p className="mt-1 text-sm text-[#57534E]">
                {copy.communityAid.methodsSubtitle}
              </p>
            </div>
            <button
              type="button"
              aria-expanded={showMethodCards}
              onClick={() => setShowMethodCards((prev) => !prev)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                showMethodCards
                  ? 'border-[#102A54] bg-[#102A54] text-white'
                  : 'border-[#B58D45]/60 bg-white text-[#102A54] hover:border-[#102A54] hover:bg-[#FAF7F2]'
              }`}
            >
              <HelpCircle
                className={`h-4 w-4 shrink-0 ${showMethodCards ? 'text-[#D9C398]' : 'text-[#B58D45]'}`}
                aria-hidden="true"
              />
              <span>{copy.guides.communityAidLabel}</span>
              {showMethodCards ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {showMethodCards && (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* HesabPay Guide Card */}
              <article className="rounded-2xl border border-[#E6DFD2] bg-white p-6">
                <div className="flex items-center gap-2 text-[#102A54]">
                  <Wallet className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                  <h4 className="text-sm font-semibold">{copy.communityAid.hesabPayTitle}</h4>
                </div>
                <p className="mt-1 text-xs text-[#57534E]">{copy.communityAid.hesabPaySubtitle}</p>
                <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#57534E]">
                  {copy.communityAid.hesabPaySteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B58D45]/60 bg-[#FAF7F2] text-[11px] font-semibold text-[#102A54] tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>

              {/* WhatsApp Guide Card */}
              <article className="rounded-2xl border border-[#E6DFD2] bg-white p-6">
                <div className="flex items-center gap-2 text-[#102A54]">
                  <MessageCircle className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                  <h4 className="text-sm font-semibold">{copy.communityAid.whatsappTitle}</h4>
                </div>
                <p className="mt-1 text-xs text-[#57534E]">{copy.communityAid.whatsappSubtitle}</p>
                <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#57534E]">
                  {copy.communityAid.whatsappSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B58D45]/60 bg-[#FAF7F2] text-[11px] font-semibold text-[#102A54] tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>

              {/* Bank Wire / Remittance Guide Card */}
              <article className="rounded-2xl border border-[#E6DFD2] bg-white p-6">
                <div className="flex items-center gap-2 text-[#102A54]">
                  <Building2 className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                  <h4 className="text-sm font-semibold">{copy.communityAid.transferTitle}</h4>
                </div>
                <p className="mt-1 text-xs text-[#57534E]">{copy.communityAid.transferSubtitle}</p>
                <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#57534E]">
                  {copy.communityAid.transferSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B58D45]/60 bg-[#FAF7F2] text-[11px] font-semibold text-[#102A54] tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          )}
        </div>

        {/* Transparency Promise */}
        <div className="mt-8 flex items-start gap-3 border border-[#E6DFD2] bg-[#FAF7F2] p-5 text-xs leading-relaxed text-[#57534E]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B58D45]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#102A54]">
              {copy.communityAid.transparencyTitle}
            </p>
            <p className="mt-1">{copy.communityAid.transparencyBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
