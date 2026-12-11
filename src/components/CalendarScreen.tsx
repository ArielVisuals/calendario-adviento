import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import type { AdventDay } from '../types/advent';
import {
  formatDayDateLabel,
  getCountdownToChristmas,
  isDayAvailable,
} from '../lib/advent';
import { BentoDayCard } from './BentoDayCard';

interface CalendarScreenProps {
  days: AdventDay[];
  openedDays: number[];
  devPreview: boolean;
  onToggleDevPreview: () => void;
  onOpenDay: (dayItem: AdventDay) => void;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
  days,
  openedDays,
  devPreview,
  onToggleDevPreview,
  onOpenDay,
}) => {
  const [countdown, setCountdown] = useState(() => getCountdownToChristmas());
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  const secretTapCount = useRef(0);
  const secretTapTimer = useRef<number | null>(null);
  const noticeTimer = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownToChristmas());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (secretTapTimer.current) window.clearTimeout(secretTapTimer.current);
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    };
  }, []);

  const handleHeaderSecretTap = () => {
    secretTapCount.current += 1;
    if (secretTapTimer.current) window.clearTimeout(secretTapTimer.current);
    secretTapTimer.current = window.setTimeout(() => {
      secretTapCount.current = 0;
    }, 1500);

    if (secretTapCount.current >= 5) {
      secretTapCount.current = 0;
      onToggleDevPreview();
    }
  };

  const handleCardPress = (dayItem: AdventDay) => {
    const available = isDayAvailable(dayItem, devPreview);
    if (!available) {
      setShakingDay(dayItem.day);
      setLockedNotice(
        `Aún falta para el día ${dayItem.day} (abre el ${formatDayDateLabel(dayItem.date)})`
      );
      window.setTimeout(() => setShakingDay(null), 380);

      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
      noticeTimer.current = window.setTimeout(() => {
        setLockedNotice(null);
      }, 2600);
      return;
    }

    onOpenDay(dayItem);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="px-4 pt-6 pb-8"
      style={{ paddingTop: 'max(24px, env(safe-area-inset-top))' }}
    >
      {/* Cabecera con contador regresivo */}
      <header className="mb-5 flex flex-col items-center text-center">
        <button
          type="button"
          onClick={handleHeaderSecretTap}
          className="font-display-serif cursor-default text-[19px] font-bold tracking-[-0.02em] text-[#D63333] select-none focus:outline-none"
          title="Toca 5 veces para activar el modo prueba"
        >
          {countdown.isChristmas ? 'Feliz Navidad' : 'Para Navidad'}
        </button>

        <div
          className="mt-2 flex items-start justify-center gap-2.5 select-none"
          aria-label={`Faltan ${countdown.days} días, ${countdown.hours} horas y ${countdown.minutes} minutos para Navidad`}
        >
          <div className="flex flex-col items-center">
            <span className="font-display-serif text-[42px] leading-[0.9] font-black text-[#D63333] tabular-nums">
              {countdown.days}
            </span>
            <span className="font-editorial-script mt-0.5 text-[23px] leading-none text-[#145338]">
              días
            </span>
          </div>

          <span
            aria-hidden="true"
            className="font-display-serif mt-0.5 text-[34px] leading-[0.9] font-black text-[#D63333]"
          >
            :
          </span>

          <div className="flex flex-col items-center">
            <span className="font-display-serif text-[42px] leading-[0.9] font-black text-[#D63333] tabular-nums">
              {countdown.hours}
            </span>
            <span className="font-editorial-script mt-0.5 text-[23px] leading-none text-[#145338]">
              horas
            </span>
          </div>

          <span
            aria-hidden="true"
            className="font-display-serif mt-0.5 text-[34px] leading-[0.9] font-black text-[#D63333]"
          >
            :
          </span>

          <div className="flex flex-col items-center">
            <span className="font-display-serif text-[42px] leading-[0.9] font-black text-[#D63333] tabular-nums">
              {countdown.minutes}
            </span>
            <span className="font-editorial-script mt-0.5 text-[23px] leading-none text-[#145338]">
              minutos
            </span>
          </div>
        </div>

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
              <span>Modo prueba activo (24 días abiertos)</span>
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

      {/* Aviso flotante cuando toca un día futuro */}
      <AnimatePresence>
        {lockedNotice && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
            role="status"
            className="pointer-events-none fixed bottom-24 left-1/2 z-40 w-[calc(100%-48px)] max-w-[360px] -translate-x-1/2 rounded-full bg-[#2A221E] px-4 py-2.5 text-center text-[12.5px] font-medium text-[#FAF8F3] shadow-lg"
          >
            {lockedNotice}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
