import { ShieldAlert } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { DEFAULT_HESABPAY_NUMBER } from '../lib/firebase';
import { StoreSettings } from '../types/store';

interface AntiScamNoticeProps {
  copy: StoreCopy;
  storeSettings: StoreSettings;
  className?: string;
}

export function AntiScamNotice({ copy, storeSettings, className = '' }: AntiScamNoticeProps) {
  const hesabPayNumber = storeSettings.hesabPayNumber?.trim() || DEFAULT_HESABPAY_NUMBER;
  const whatsappNumber = storeSettings.managerWhatsapp.trim();

  return (
    <div
      role="alert"
      className={`rounded-2xl border border-[#B4533C]/45 bg-[#FEF6F3] p-4 text-xs leading-relaxed text-[#57534E] ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-[#B4533C]"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#7C2D12]">{copy.security.antiScamTitle}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">
            {copy.security.antiScamBody}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-[#B4533C]/25 bg-white px-3 py-2">
              <p className="text-[10px] font-medium text-[#78716C]">
                {copy.security.officialWhatsappLabel}
              </p>
              <p
                dir="ltr"
                className="mt-0.5 text-xs font-bold text-[#102A54] tabular-nums"
              >
                {whatsappNumber}
              </p>
            </div>
            <div className="rounded-xl border border-[#B4533C]/25 bg-white px-3 py-2">
              <p className="text-[10px] font-medium text-[#78716C]">
                {copy.security.officialHesabPayLabel}
              </p>
              <p
                dir="ltr"
                className="mt-0.5 text-xs font-bold text-[#102A54] tabular-nums"
              >
                {hesabPayNumber}
              </p>
            </div>
          </div>

          <p className="mt-2.5 text-[11px] font-medium text-[#7C2D12]">
            {copy.security.neverShareCodeNote}
          </p>
        </div>
      </div>
    </div>
  );
}
