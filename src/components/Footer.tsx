import { Globe, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { BRAND_LOGO_URL } from '../lib/firebase';
import { ActiveSection, StoreSettings } from '../types/store';
import { BuyersView } from './MobileBottomNav';

interface FooterProps {
  copy: StoreCopy;
  storeSettings: StoreSettings;
  onSelectSection: (section: ActiveSection) => void;
  onSelectBuyersView?: (view: BuyersView) => void;
}

export function Footer({ copy, storeSettings, onSelectSection, onSelectBuyersView }: FooterProps) {
  const whatsappDigits = storeSettings.managerWhatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hello Soozan Manager, I would like assistance with an order or artisan submission.'
  )}`;

  return (
    <footer
      id="contact"
      className="border-t border-[#183B75] bg-[#102A54] pb-20 text-[#FAF7F2] lg:pb-0"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary with Logo */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={() => onSelectSection('buyers')}
              className="inline-flex items-center gap-3"
            >
              <img
                src={BRAND_LOGO_URL}
                alt={copy.brandName}
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full border-2 border-[#D9C398]/60 bg-white object-cover"
              />
              <span className="font-display text-3xl font-semibold text-white">
                {copy.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E6DFD2]/90">
              {copy.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#D9C398]">
              {copy.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E6DFD2]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('buyers');
                    onSelectBuyersView?.('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition-colors hover:text-white"
                >
                  {copy.nav.collection}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('producers');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition-colors hover:text-white"
                >
                  {copy.nav.producers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('buyers');
                    onSelectBuyersView?.('aid');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition-colors hover:text-white"
                >
                  {copy.nav.aid}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSection('buyers');
                    onSelectBuyersView?.('story');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="transition-colors hover:text-white"
                >
                  {copy.nav.story}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Direct WhatsApp */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#D9C398]">
              {copy.footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#E6DFD2]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9C398]" aria-hidden="true" />
                <span>{copy.footer.dispatchLocation}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D9C398]" aria-hidden="true" />
                <a
                  href={`mailto:${storeSettings.managerEmail}`}
                  className="transition-colors hover:text-white"
                >
                  {storeSettings.managerEmail}
                </a>
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 border border-[#D9C398]/50 bg-[#183B75] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#D9C398] hover:bg-[#1E478A] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
              <span>{copy.footer.whatsappButton}</span>
            </a>
          </div>

          {/* International Dispatch Emblems */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#D9C398]">
              {copy.footer.shippingTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {copy.footer.shippingEmblems.map((emblem, index) => {
                const Icon = index === 2 ? ShieldCheck : Globe;
                return (
                  <li
                    key={emblem}
                    className="flex items-center gap-3 border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-[#FAF7F2]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#D9C398]" aria-hidden="true" />
                    <span>{emblem}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-[#E6DFD2]/75">
          <p>{copy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
