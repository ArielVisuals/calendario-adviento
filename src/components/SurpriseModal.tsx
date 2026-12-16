import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Film, Gift, Sparkles, X } from 'lucide-react';
import type { AdventDay } from '../types/advent';
import { formatDayDateLabel } from '../lib/advent';
import { HolidayCharm } from './illustrations/HolidayCharms';

interface SurpriseModalProps {
  dayItem: AdventDay | null;
  justUnlocked: boolean;
  onClose: () => void;
  onGoToSurprises: () => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({
  dayItem,
  justUnlocked,
  onClose,
  onGoToSurprises,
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
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2E20]/65 px-5 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="surprise-modal-title"
        >
          <motion.div
            key={`modal-card-${dayItem.day}`}
            initial={{ opacity: 0, scale: 0.92, y: 18, rotateX: justUnlocked ? 12 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={
              justUnlocked
                ? { type: 'spring', bounce: 0.2, duration: 0.48 }
                : { type: 'spring', bounce: 0, duration: 0.34 }
            }
            onClick={(e) => e.stopPropagation()}
            className="paper-surface no-scrollbar relative max-h-[88dvh] w-full max-w-[370px] overflow-y-auto rounded-[24px] border border-[#DDD3BD] p-6 text-center shadow-[0_24px_48px_-12px_rgba(12,26,18,0.45)]"
          >
            {/* Botón cerrar 44x44 */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar sorpresa"
              className="tactile-press absolute top-3 right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#6F645B] transition-colors hover:bg-black/5 hover:text-[#2A221E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Encabezado del día */}
            <div className="flex flex-col items-center pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#145338]/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#145338] uppercase">
                <Sparkles className="h-3 w-3" />
                {formatDayDateLabel(dayItem.date)}
              </span>

              <div className="mt-3 flex items-center justify-center gap-3">
                {dayItem.charm && (
                  <HolidayCharm type={dayItem.charm} className="h-12 w-12" />
                )}
                <span className="font-display-serif text-[52px] leading-none font-black text-[#D63333]">
                  {dayItem.day}
                </span>
              </div>

              <h2
                id="surprise-modal-title"
                className="font-display-serif mt-2 text-[23px] leading-tight font-bold text-[#2A221E]"
              >
                {dayItem.title}
              </h2>

              <p className="mt-3 text-[14px] leading-relaxed text-[#574D45]">
                {dayItem.message}
              </p>
            </div>

            {dayItem.imageSrc && (
              <figure className="mt-4 rounded-[16px] border border-[#DDD2BC] bg-[#FAF8F2] p-2.5 pb-3 shadow-[0_10px_24px_-10px_rgba(32,20,12,0.3)]">
                <img
                  src={dayItem.imageSrc}
                  alt={dayItem.imageCaption ?? dayItem.title}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[3/4] w-full rounded-[10px] bg-[#E6DEC8] object-cover"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  {dayItem.imageCaption ? (
                    <figcaption className="font-editorial-script text-[22px] leading-none text-[#145338]">
                      {dayItem.imageCaption}
                    </figcaption>
                  ) : (
                    <span />
                  )}
                  <a
                    href={dayItem.imageSrc}
                    download={`dia-${dayItem.day}-sorpresa.jpg`}
                    className="tactile-press inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[#145338]/25 bg-[#F4F1E8] px-3 py-1 text-[11px] font-semibold text-[#145338] hover:bg-[#E6DEC8]/70"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Guardar
                  </a>
                </div>
              </figure>
            )}

            {dayItem.videoSrc && (
              <div className="mt-4 overflow-hidden rounded-[16px] border border-[#D8CCB4] bg-[#17120F] shadow-[0_8px_20px_-8px_rgba(20,14,10,0.35)]">
                <video
                  key={dayItem.videoSrc}
                  src={dayItem.videoSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-black object-contain"
                />
                {dayItem.videoCaption && (
                  <div className="flex items-center justify-center gap-1.5 bg-[#231B16] px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#E6DEC8]">
                    <Film className="h-3 w-3 text-[#E23832]" />
                    <span>{dayItem.videoCaption}</span>
                  </div>
                )}
              </div>
            )}

            {/* Tarjeta resumen del cupón desbloqueado */}
            <div className="mt-5 rounded-[16px] border border-dashed border-[#145338]/35 bg-[#E6DEC8]/65 px-4 py-3.5">
              <p className="text-[11px] font-semibold tracking-wider text-[#145338] uppercase">
                {dayItem.couponCategory}
              </p>
              <p className="font-display-serif mt-0.5 text-[22px] leading-tight font-extrabold text-[#D63333]">
                {dayItem.couponTitle}
              </p>
              <p className="font-editorial-script mt-0.5 text-[22px] leading-none text-[#145338]">
                {dayItem.couponSubtitle}
              </p>
            </div>

            {/* Acciones */}
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={onGoToSurprises}
                className="tactile-press flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D63333] px-5 text-[14px] font-semibold text-[#FAF8F3] shadow-[0_8px_18px_-6px_rgba(214,51,51,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338]"
              >
                <Gift className="h-4 w-4" />
                Ver en mis sorpresas
              </button>
              <button
                type="button"
                onClick={onClose}
                className="tactile-press flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full text-[13px] font-medium text-[#6F645B] hover:text-[#2A221E]"
              >
                Seguir en el calendario
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
