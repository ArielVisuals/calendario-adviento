import React from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import type { AdventDay } from '../types/advent';
import { VintageTicket } from './VintageTicket';

interface SurprisesScreenProps {
  days: AdventDay[];
  openedDays: number[];
  redeemedDays: number[];
  onToggleRedeem: (day: number) => void;
  onPreviewDay?: (dayItem: AdventDay) => void;
  onGoToCalendar: () => void;
}

export const SurprisesScreen: React.FC<SurprisesScreenProps> = ({
  days,
  openedDays,
  redeemedDays,
  onToggleRedeem,
  onPreviewDay,
  onGoToCalendar,
}) => {
  const unlockedItems = days.filter((item) => openedDays.includes(item.day));

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="px-5 pt-7 pb-28"
      style={{ paddingTop: 'max(28px, env(safe-area-inset-top))' }}
    >
      <header className="mb-6 text-center">
        <h1 className="font-display-serif text-[34px] leading-[1.02] font-black text-[#D63333]">
          Sorpresas
          <br />
          Desbloqueadas
        </h1>
        <p className="mx-auto mt-2.5 max-w-[260px] text-[13px] leading-[1.45] text-[#5C5149]">
          Todos los vales que ya abriste esta temporada. Toca cualquiera para
          marcarlo como canjeado.
        </p>
      </header>

      {unlockedItems.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-dashed border-[#C7BCA3] bg-[#E6DEC8]/45 px-6 py-9 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D63333]/10 text-[#D63333]">
            <Gift className="h-6 w-6" />
          </div>
          <h2 className="font-display-serif mt-3 text-[20px] font-bold text-[#2A221E]">
            Todavía no hay cupones abiertos
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#62574E]">
            Cada puerta que abras en el calendario aparecerá aquí como un boleto
            listo para disfrutar.
          </p>
          <button
            type="button"
            onClick={onGoToCalendar}
            className="tactile-press mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#D63333] px-6 text-[13.5px] font-semibold text-[#FAF8F3] shadow-[0_8px_18px_-6px_rgba(214,51,51,0.45)]"
          >
            Ir al calendario
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {unlockedItems.map((item) => (
            <VintageTicket
              key={item.day}
              dayItem={item}
              isRedeemed={redeemedDays.includes(item.day)}
              onToggleRedeem={onToggleRedeem}
              onPreviewDay={onPreviewDay}
            />
          ))}
        </div>
      )}
    </motion.section>
  );
};
