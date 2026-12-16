import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Gift, Smile } from 'lucide-react';
import type { TabId } from '../types/advent';

interface FloatingBottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unredeemedCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'calendar', label: 'Calendario', icon: Calendar },
  { id: 'surprises', label: 'Sorpresas desbloqueadas', icon: Gift },
  { id: 'notes', label: 'Notas y dedicatoria', icon: Smile },
];

export const FloatingBottomNav: React.FC<FloatingBottomNavProps> = ({
  activeTab,
  onSelectTab,
  unredeemedCount,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center bg-gradient-to-t from-[#F4F1E8]/90 via-[#F4F1E8]/45 to-transparent px-4 pt-6"
      style={{ paddingBottom: 'max(18px, env(safe-area-inset-bottom))' }}
    >
      <nav
        aria-label="Navegación principal"
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#D63333] p-1.5 shadow-[0_14px_30px_-8px_rgba(124,20,27,0.52),0_2px_6px_rgba(0,0,0,0.12)] ring-1 ring-white/15"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className="tactile-press relative flex h-11 w-12 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', bounce: 0, duration: 0.32 }}
                  className="absolute inset-0 rounded-full bg-[#FAF8F3] shadow-sm"
                />
              )}
              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  className={`h-[19px] w-[19px] transition-colors duration-150 ${
                    isActive ? 'text-[#D63333]' : 'text-[#FAF8F3]/95'
                  }`}
                />
              </span>
              {item.id === 'surprises' && unredeemedCount > 0 && (
                <span
                  aria-label={`${unredeemedCount} sorpresas por canjear`}
                  className={`absolute top-1.5 right-1.5 z-20 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none ${
                    isActive
                      ? 'bg-[#145338] text-[#FAF8F3]'
                      : 'bg-[#FAF8F3] text-[#D63333]'
                  }`}
                >
                  {unredeemedCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
