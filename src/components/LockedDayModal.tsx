import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarClock, Gift, Lock, X } from 'lucide-react';
import type { AdventDay } from '../types/advent';
import { formatDayDateLabel } from '../lib/advent';

interface LockedDayModalProps {
  dayItem: AdventDay | null;
  onClose: () => void;
}

export const LockedDayModal: React.FC<LockedDayModalProps> = ({
  dayItem,
  onClose,
}) => {
  useEffect(() => {
    if (!dayItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dayItem, onClose]);

  return (
    <AnimatePresence>
      {dayItem && (
        <motion.div
          key="locked-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2E20]/60 px-5 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="locked-modal-title"
        >
          <motion.div
            key={`locked-modal-card-${dayItem.day}`}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="paper-surface relative w-full max-w-[330px] overflow-hidden rounded-[24px] border border-[#DDD3BD] p-6 text-center shadow-[0_24px_48px_-12px_rgba(12,26,18,0.45)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar aviso"
              className="tactile-press absolute top-3 right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#6F645B] transition-colors hover:bg-black/5 hover:text-[#2A221E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mt-1 flex h-12 w-12 items-center justify-center rounded-full bg-[#D63333]/10 text-[#D63333]">
              <Lock className="h-5 w-5 stroke-[2.2]" />
            </div>

            <p className="font-editorial-script mt-3 text-[28px] leading-none text-[#145338]">
              Mi amor, paciencia
            </p>

            <h2
              id="locked-modal-title"
              className="font-display-serif mt-1 text-[25px] leading-tight font-black text-[#D63333]"
            >
              Aún no toca el día {dayItem.day}
            </h2>

            <p className="mt-2.5 text-[14px] leading-relaxed text-[#574D45]">
              {dayItem.isPlaceholder
                ? 'Todavía estoy preparando esta sorpresa para ti. Muy pronto se va a abrir aquí.'
                : `Esta sorpresa sigue envuelta. Se abre el ${formatDayDateLabel(dayItem.date)}, así que toca esperar un poquito más.`}
            </p>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#145338]/30 bg-[#E6DEC8]/70 px-3.5 py-1 text-[11.5px] font-semibold text-[#145338]">
              {dayItem.isPlaceholder ? (
                <>
                  <Gift className="h-3.5 w-3.5" />
                  <span>Preparando sorpresa</span>
                </>
              ) : (
                <>
                  <CalendarClock className="h-3.5 w-3.5" />
                  <span>Disponible el {formatDayDateLabel(dayItem.date)}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="tactile-press mt-5 flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#D63333] px-5 text-[14px] font-semibold text-[#FAF8F3] shadow-[0_8px_18px_-6px_rgba(214,51,51,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338]"
            >
              Está bien, espero
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
