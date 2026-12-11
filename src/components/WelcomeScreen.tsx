import React from 'react';
import { motion } from 'framer-motion';
import { WELCOME_CONTENT } from '../data/adventDays';
import { ChristmasTreeIllustration } from './illustrations/ChristmasTreeIllustration';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className="flex min-h-full flex-col items-center justify-between px-6 pt-7 pb-10 text-center"
      style={{
        paddingTop: 'max(28px, env(safe-area-inset-top))',
        paddingBottom: 'max(36px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Ilustración editorial del árbol nevado */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0, duration: 0.55 }}
        className="mt-1 flex w-full items-center justify-center"
      >
        <ChristmasTreeIllustration className="h-auto w-[265px] max-w-[78%] select-none" />
      </motion.div>

      {/* Bloque tipográfico bicolor + copy cálido */}
      <div className="mt-2 flex flex-col items-center">
        <h1 className="font-display-serif text-[46px] leading-[0.95] font-black tracking-[-0.03em] text-[#D63333] uppercase">
          {WELCOME_CONTENT.serifTitle}
        </h1>
        <p className="font-editorial-script -mt-1.5 text-[36px] leading-none text-[#145338]">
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
