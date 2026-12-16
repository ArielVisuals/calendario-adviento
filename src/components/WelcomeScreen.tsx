import React from 'react';
import { motion } from 'framer-motion';
import { WELCOME_CONTENT } from '../data/adventDays';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
      className="no-scrollbar absolute inset-0 z-35 flex min-h-full flex-col items-center justify-between overflow-y-auto bg-[#F4F1E8] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,253,248,0.55)_0%,rgba(232,224,206,0.25)_100%)] px-6 pt-7 pb-10 text-center"
      style={{
        paddingTop: 'max(28px, env(safe-area-inset-top))',
        paddingBottom: 'max(36px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Ilustración editorial del árbol nevado */}
      <div className="mt-1 flex w-full items-center justify-center">
        <img
          src="/images/christmas-tree.jpg"
          alt="Árbol de Navidad nevado con esferas rojas"
          width={675}
          height={900}
          loading="eager"
          decoding="sync"
          className="h-auto w-[270px] max-w-[82%] object-contain select-none"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 88% at 50% 50%, black 74%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 84% 88% at 50% 50%, black 74%, transparent 100%)',
          }}
        />
      </div>

      {/* Bloque tipográfico bicolor + copy cálido */}
      <div className="mt-2 flex flex-col items-center">
        <h1 className="font-display-serif text-[44px] leading-[0.95] font-black tracking-[-0.03em] text-[#D63333] uppercase">
          {WELCOME_CONTENT.serifTitle}
        </h1>
        <p className="font-editorial-script mt-1.5 text-[34px] leading-none text-[#145338]">
          {WELCOME_CONTENT.scriptSubtitle}
        </p>

        <p className="mt-4 max-w-[270px] text-[14px] leading-[1.48] font-normal text-[#4D433C]">
          {WELCOME_CONTENT.intro}
        </p>
      </div>

      {/* Botón CTA pill rojo */}
      <div className="mt-6 w-full max-w-[260px]">
        <motion.button
          type="button"
          onClick={onStart}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.1 }}
          className="hover-lift tactile-press flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-full bg-[#D63333] px-7 text-[15px] font-semibold tracking-[-0.01em] text-[#FAF8F3] shadow-[0_12px_24px_-8px_rgba(214,51,51,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145338] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1E8]"
        >
          {WELCOME_CONTENT.ctaLabel}
        </motion.button>
      </div>
    </motion.section>
  );
};
