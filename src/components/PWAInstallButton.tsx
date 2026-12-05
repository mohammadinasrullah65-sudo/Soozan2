import { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAProps {
  copy: StoreCopy;
}

export function PWAInstallButton({ copy }: PWAProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#B58D45] bg-[#102A54] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#183B75] whitespace-nowrap shrink-0"
      >
        <Download className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
        <span>{copy.pwa.installButton}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#B58D45] bg-white px-3 py-1.5 text-xs font-medium text-[#102A54] transition-colors hover:bg-[#F4EFE6] whitespace-nowrap shrink-0"
        >
          <Smartphone className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
          <span>{copy.pwa.installIosButton}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A54]/60 p-4 backdrop-blur-[1px]">
            <div className="w-full max-w-sm border border-[#E6DFD2] bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD2] pb-3">
                <h3 className="font-display text-lg font-semibold text-[#102A54]">
                  {copy.pwa.iosModalTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={copy.pwa.iosClose}
                  className="text-[#57534E] hover:text-[#102A54]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#57534E]">
                <p>{copy.pwa.iosStep1}</p>
                <p>{copy.pwa.iosStep2}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full bg-[#102A54] py-2.5 text-xs font-semibold text-white hover:bg-[#183B75]"
              >
                {copy.pwa.iosClose}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator({ copy }: PWAProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 start-4 z-50 flex items-center gap-2 border border-[#B58D45] bg-[#102A54] px-3.5 py-2 text-xs font-medium text-white shadow-lg">
      <WifiOff className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
      <span>{copy.pwa.offlineBanner}</span>
    </div>
  );
}
