import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import type { AdventDay } from '../types/advent';
import { isDayAvailable } from '../lib/advent';
import { BentoDayCard } from './BentoDayCard';
import { ChristmasCountdown } from './ChristmasCountdown';

interface CalendarScreenProps {
  days: AdventDay[];
  openedDays: number[];
  devPreview: boolean;
  onToggleDevPreview: () => void;
  onOpenDay: (dayItem: AdventDay) => void;
  onLockedDay: (dayItem: AdventDay) => void;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
  days,
  openedDays,
  devPreview,
  onToggleDevPreview,
  onOpenDay,
  onLockedDay,
}) => {
  const [shakingDay, setShakingDay] = useState<number | null>(null);

  const secretTapCount = useRef(0);
  const secretTapTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (secretTapTimer.current) window.clearTimeout(secretTapTimer.current);
    };
  }, []);

  const handleHeaderSecretTap = useCallback(() => {
    secretTapCount.current += 1;
    if (secretTapTimer.current) window.clearTimeout(secretTapTimer.current);
    secretTapTimer.current = window.setTimeout(() => {
      secretTapCount.current = 0;
    }, 1500);

    if (secretTapCount.current >= 5) {
      secretTapCount.current = 0;
      onToggleDevPreview();
    }
  }, [onToggleDevPreview]);

  const handleCardPress = useCallback(
    (dayItem: AdventDay) => {
      const available = isDayAvailable(dayItem, devPreview);
      if (!available) {
        setShakingDay(dayItem.day);
        window.setTimeout(() => setShakingDay(null), 380);
        onLockedDay(dayItem);
        return;
      }

      onOpenDay(dayItem);
    },
    [devPreview, onOpenDay, onLockedDay]
  );

  return (
    <section
      className="px-4 pt-6 pb-28"
      style={{ paddingTop: 'max(24px, env(safe-area-inset-top))' }}
    >
      {/* Cabecera con contador regresivo */}
      <header className="mb-5 flex flex-col items-center text-center">
        <ChristmasCountdown onSecretHeaderTap={handleHeaderSecretTap} />

        {/* Banner discreto si el modo preview/dev está activo */}
        <AnimatePresence>
          {devPreview && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#145338]/25 bg-[#E6DEC8]/90 px-3 py-1 text-[11px] font-medium text-[#145338]"
            >
              <Eye className="h-3.5 w-3.5" />
             
              <button
                type="button"
                onClick={onToggleDevPreview}
                className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#145338] px-2 py-0.5 text-[10px] font-semibold text-[#F4F1E8]"
              >
                <EyeOff className="h-2.5 w-2.5" />
                Salir
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Grid asimétrico estilo Bento de 3 columnas */}
      <div className="grid auto-rows-[96px] grid-cols-3 gap-2.5">
        {days.map((dayItem) => (
          <BentoDayCard
            key={dayItem.day}
            dayItem={dayItem}
            isAvailable={isDayAvailable(dayItem, devPreview)}
            isOpened={openedDays.includes(dayItem.day)}
            isShaking={shakingDay === dayItem.day}
            onPress={handleCardPress}
          />
        ))}
      </div>
    </section>
  );
};
