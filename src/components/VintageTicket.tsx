import React from 'react';
import { Camera, Check, Play } from 'lucide-react';
import type { AdventDay, CouponTheme } from '../types/advent';

interface VintageTicketProps {
  dayItem: AdventDay;
  isRedeemed: boolean;
  onToggleRedeem: (day: number) => void;
  onPreviewDay?: (dayItem: AdventDay) => void;
}

const THEME_STYLES: Record<
  CouponTheme,
  {
    bg: string;
    category: string;
    title: string;
    subtitle: string;
    divider: string;
    stubBg: string;
    stubText: string;
  }
> = {
  mint: {
    bg: 'bg-[#68B684]',
    category: 'text-[#145338]',
    title: 'text-[#D63333]',
    subtitle: 'text-[#145338]',
    divider: 'border-[#F4F1E8]/75',
    stubBg: 'bg-[#D63333]',
    stubText: 'text-[#FAF8F3]',
  },
  kraft: {
    bg: 'bg-[#E6DEC8]',
    category: 'text-[#2A221E]',
    title: 'text-[#D63333]',
    subtitle: 'text-[#2A221E]',
    divider: 'border-[#B9AD93]',
    stubBg: 'bg-[#145338]',
    stubText: 'text-[#FAF8F3]',
  },
  wine: {
    bg: 'bg-[#8C232B]',
    category: 'text-[#F4F1E8]/85',
    title: 'text-[#FAF8F3]',
    subtitle: 'text-[#E6DEC8]',
    divider: 'border-[#F4F1E8]/55',
    stubBg: 'bg-[#F4F1E8]',
    stubText: 'text-[#8C232B]',
  },
};

const SIDE_NOTCH_COUNT = 5;

export const VintageTicket: React.FC<VintageTicketProps> = ({
  dayItem,
  isRedeemed,
  onToggleRedeem,
  onPreviewDay,
}) => {
  const styles = THEME_STYLES[dayItem.couponTheme];

  return (
    <article className="relative">
      <button
        type="button"
        onClick={() => onToggleRedeem(dayItem.day)}
        aria-pressed={isRedeemed}
        aria-label={`${dayItem.couponTitle} (${dayItem.couponSubtitle}). ${
          isRedeemed ? 'Canjeado. Toca para desmarcar.' : 'Toca para marcar como canjeado.'
        }`}
        className={`tactile-press hover-lift relative flex min-h-[112px] w-full cursor-pointer items-stretch overflow-hidden text-left shadow-[0_3px_10px_rgba(32,24,18,0.08)] transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1E8] ${
          styles.bg
        } ${isRedeemed ? 'opacity-72' : 'opacity-100'}`}
      >
        {/* Muescas perforadas laterales izquierdas */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 -left-1.5 z-10 flex flex-col justify-evenly py-1.5"
        >
          {Array.from({ length: SIDE_NOTCH_COUNT }).map((_, i) => (
            <span
              key={i}
              className="block h-3 w-3 rounded-full bg-[#F4F1E8]"
            />
          ))}
        </span>

        {/* Muescas perforadas laterales derechas */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[-6px] bottom-0 z-10 flex flex-col justify-evenly py-1.5"
        >
          {Array.from({ length: SIDE_NOTCH_COUNT }).map((_, i) => (
            <span
              key={i}
              className="block h-3 w-3 rounded-full bg-[#F4F1E8]"
            />
          ))}
        </span>

        {/* Cuerpo principal izquierdo del boleto */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-3.5 text-center">
          <span
            className={`font-display-serif text-[15px] leading-tight font-bold tracking-[-0.01em] ${styles.category}`}
          >
            {dayItem.couponCategory}
          </span>

          <span
            className={`font-display-serif mt-1 text-[23px] leading-[1.02] font-black ${styles.title}`}
          >
            {dayItem.couponTitle}
          </span>

          <span
            className={`font-editorial-script mt-0.5 text-[22px] leading-none ${styles.subtitle}`}
          >
            {dayItem.couponSubtitle}
          </span>

          {/* Sello físico de canjeado */}
          {isRedeemed && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#145338]/40 bg-[#F4F1E8]/92 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#145338] uppercase">
              <Check className="h-3 w-3 stroke-[2.6]" />
              Canjeado
            </span>
          )}
        </div>

        {/* Línea punteada vertical de corte + muescas superior/inferior */}
        <div className="relative flex items-center">
          <span
            aria-hidden="true"
            className="absolute -top-2 -left-2 z-10 h-4 w-4 rounded-full bg-[#F4F1E8]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 z-10 h-4 w-4 rounded-full bg-[#F4F1E8]"
          />
          <div
            aria-hidden="true"
            className={`h-[82%] border-l-2 border-dashed ${styles.divider}`}
          />
        </div>

        {/* Talón derecho con etiqueta vertical */}
        <div className="flex w-[72px] shrink-0 items-center justify-center px-2 py-3">
          <span
            className={`inline-flex items-center justify-center rounded-[5px] px-2 py-2.5 text-[11px] font-extrabold tracking-[0.14em] uppercase [writing-mode:vertical-rl] rotate-180 ${styles.stubBg} ${styles.stubText}`}
          >
            {dayItem.couponStub}
          </span>
        </div>
      </button>

      {(dayItem.videoSrc || dayItem.imageSrc) && onPreviewDay && (
        <div className="mt-1.5 flex justify-end px-1">
          <button
            type="button"
            onClick={() => onPreviewDay(dayItem)}
            className="tactile-press inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#145338]/25 bg-[#FAF7EE] px-3 py-1 text-[11.5px] font-semibold text-[#145338] shadow-xs hover:bg-[#E6DEC8]/60"
          >
            {dayItem.videoSrc ? (
              <>
                <Play className="h-3 w-3 fill-current" />
                Ver video del día {dayItem.day}
              </>
            ) : (
              <>
                <Camera className="h-3 w-3" />
                Ver foto del día {dayItem.day}
              </>
            )}
          </button>
        </div>
      )}
    </article>
  );
};
