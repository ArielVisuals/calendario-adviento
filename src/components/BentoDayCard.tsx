import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import type { AdventDay, BentoSpan, CardPattern, CharmType } from '../types/advent';
import { HolidayCharm } from './illustrations/HolidayCharms';

interface BentoDayCardProps {
  dayItem: AdventDay;
  isAvailable: boolean;
  isOpened: boolean;
  isShaking: boolean;
  onPress: (dayItem: AdventDay) => void;
}

const SPAN_CLASSES: Record<BentoSpan, string> = {
  '2x2': 'col-span-2 row-span-2',
  '1x1': 'col-span-1 row-span-1',
  '2x1': 'col-span-2 row-span-1',
  '1x2': 'col-span-1 row-span-2',
  '3x1': 'col-span-3 row-span-1',
};

const PATTERN_CLASSES: Record<CardPattern, string> = {
  'mint-stripes': 'pattern-mint-stripes',
  'forest-stars': 'pattern-forest-stars',
  'wine-snow': 'pattern-wine-snow',
  'kraft-paper': 'pattern-kraft-paper',
  'wine-stripes': 'pattern-wine-stripes',
};

const CHARM_POSITION: Partial<Record<CharmType, string>> = {
  gingerbread: '-bottom-2 left-2 w-[56px] h-[64px]',
  gift: 'top-1/2 -translate-y-1/2 left-3 w-[64px] h-[60px]',
  'santa-hat': '-bottom-2 left-1/2 -translate-x-1/2 w-[74px] h-[62px]',
  'candy-cane': '-bottom-3 right-3 w-[48px] h-[72px]',
  ornament: 'bottom-2 left-1/2 -translate-x-1/2 w-[46px] h-[54px]',
  holly: 'bottom-1.5 left-3 w-[52px] h-[46px]',
  cocoa: 'bottom-2 left-3 w-[54px] h-[54px]',
  star: 'top-1/2 -translate-y-1/2 left-4 w-[50px] h-[50px]',
};

export const BentoDayCard: React.FC<BentoDayCardProps> = React.memo(({
  dayItem,
  isAvailable,
  isOpened,
  isShaking,
  onPress,
}) => {
  const isLarge = dayItem.bentoSpan === '2x2' || dayItem.bentoSpan === '3x1';
  const isDarkPattern =
    dayItem.pattern === 'forest-stars' ||
    dayItem.pattern === 'wine-snow' ||
    dayItem.pattern === 'wine-stripes';

  return (
    <motion.button
      type="button"
      onClick={() => onPress(dayItem)}
      animate={
        isShaking
          ? { x: [0, -6, 6, -4, 4, 0] }
          : { x: 0 }
      }
      transition={
        isShaking
          ? { duration: 0.34, ease: 'easeOut' }
          : { type: 'spring', bounce: 0, duration: 0.3 }
      }
      whileTap={{ scale: 0.965 }}
      aria-label={
        isOpened
          ? `Día ${dayItem.day}, abierto: ${dayItem.couponTitle}`
          : isAvailable
            ? `Abrir día ${dayItem.day}`
            : dayItem.isPlaceholder
              ? `Día ${dayItem.day}, bloqueado (próximamente)`
              : `Día ${dayItem.day}, disponible el ${dayItem.date}`
      }
      className={`hover-lift group relative flex cursor-pointer items-center justify-center overflow-visible rounded-[14px] ${SPAN_CLASSES[dayItem.bentoSpan]} ${PATTERN_CLASSES[dayItem.pattern]} shadow-[0_2px_6px_rgba(25,18,12,0.08)] ring-1 ring-inset ring-black/6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1E8]`}
    >
      {/* Textura sutil de papel encima del patrón */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[14px] bg-gradient-to-br from-white/14 via-transparent to-black/10"
      />

      {/* Sello discreto de estado (abierto o bloqueado) */}
      {isOpened ? (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[#F4F1E8]/92 text-[#145338] shadow-xs"
        >
          <Check className="h-3 w-3 stroke-[2.7]" />
        </span>
      ) : (
        !isAvailable && (
          <span
            aria-hidden="true"
            className={`absolute top-2 right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full ${
              isDarkPattern
                ? 'bg-black/20 text-[#F4F1E8]/80'
                : 'bg-[#2A221E]/10 text-[#2A221E]/55'
            }`}
          >
            <Lock className="h-2.5 w-2.5 stroke-[2.2]" />
          </span>
        )
      )}

      {/* Número editorial en serif rojo */}
      <span
        className={`font-display-serif relative z-10 font-black leading-none select-none transition-transform duration-150 ${
          isLarge ? 'text-[38px]' : 'text-[30px]'
        } ${
          isDarkPattern
            ? 'text-[#F54E45] drop-shadow-[0_1px_2px_rgba(32,5,8,0.65)]'
            : 'text-[#D63333]'
        } ${dayItem.charm === 'gift' ? 'translate-x-5' : ''} ${
          dayItem.charm === 'santa-hat' ? '-translate-y-4' : ''
        } ${dayItem.charm === 'star' ? 'translate-x-4' : ''}`}
      >
        {dayItem.day}
      </span>

      {/* Dije decorativo navideño que sobresale sutilmente */}
      {dayItem.charm && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 select-none ${
            CHARM_POSITION[dayItem.charm] ?? 'bottom-1 right-2 w-12 h-12'
          }`}
        >
          <HolidayCharm type={dayItem.charm} className="h-full w-full" />
        </span>
      )}
    </motion.button>
  );
});
