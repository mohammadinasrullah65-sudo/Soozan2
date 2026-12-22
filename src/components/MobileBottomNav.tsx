import { PencilRuler, Store, UserRoundPen } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { ActiveSection } from '../types/store';

export type BuyersView = 'shop' | 'custom' | 'reviews' | 'aid' | 'story' | 'contact';

interface MobileBottomNavProps {
  copy: StoreCopy;
  activeSection: ActiveSection;
  buyersView: BuyersView;
  onSelectBuyers: () => void;
  onSelectProducers: () => void;
  onSelectCustomOrder: () => void;
}

export function MobileBottomNav({
  copy,
  activeSection,
  buyersView,
  onSelectBuyers,
  onSelectProducers,
  onSelectCustomOrder,
}: MobileBottomNavProps) {
  const effectiveTab =
    activeSection === 'producers'
      ? 'producers'
      : activeSection === 'buyers'
        ? buyersView === 'custom'
          ? 'customOrder'
          : 'buyers'
        : null;

  const items = [
    {
      id: 'buyers' as const,
      label: copy.bottomNav.buyers,
      icon: Store,
      onClick: onSelectBuyers,
    },
    {
      id: 'producers' as const,
      label: copy.bottomNav.producers,
      icon: UserRoundPen,
      onClick: onSelectProducers,
    },
    {
      id: 'customOrder' as const,
      label: copy.bottomNav.customOrder,
      icon: PencilRuler,
      onClick: onSelectCustomOrder,
    },
  ];

  return (
    <nav
      aria-label={copy.menu.portalsTitle}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6DFD2] bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_rgba(16,42,84,0.06)] lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = effectiveTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 px-1 text-[11px] transition-colors ${
                isActive
                  ? 'font-semibold text-[#B4533C]'
                  : 'font-medium text-[#57534E] hover:text-[#102A54]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-7 top-0 h-[2.5px] rounded-full bg-[#B4533C]"
                />
              )}
              <Icon
                className={`h-5 w-5 ${isActive ? 'text-[#B4533C]' : 'text-[#57534E]'}`}
                strokeWidth={isActive ? 2.1 : 1.7}
                aria-hidden="true"
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
