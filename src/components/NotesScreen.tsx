import React from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { DEDICATION_CONTENT } from '../data/adventDays';

interface NotesScreenProps {
  openedCount: number;
  redeemedCount: number;
  totalDays: number;
  devPreview: boolean;
  onToggleDevPreview: () => void;
  onRevisitWelcome: () => void;
}

export const NotesScreen: React.FC<NotesScreenProps> = ({
  openedCount,
  redeemedCount,
  totalDays,
  devPreview,
  onToggleDevPreview,
  onRevisitWelcome,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="px-5 pt-7 pb-28"
      style={{ paddingTop: 'max(28px, env(safe-area-inset-top))' }}
    >
      <header className="text-center">
        <p className="font-editorial-script text-[28px] leading-none text-[#145338]">
          {DEDICATION_CONTENT.eyebrow}
        </p>
        <h1 className="font-display-serif mt-0.5 text-[31px] leading-[1.05] font-black text-[#D63333]">
          {DEDICATION_CONTENT.heading}
        </h1>
      </header>

      {/* Tarjeta editorial de carta */}
      <div className="mt-6 rounded-[20px] border border-[#DFD5BE] bg-[#FAF7EE] p-6 shadow-[0_6px_18px_-8px_rgba(32,24,18,0.1)]">
        <div className="space-y-4 text-[14.5px] leading-[1.62] text-[#3F362F]">
          {DEDICATION_CONTENT.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <p className="font-editorial-script mt-6 text-right text-[28px] text-[#145338]">
          {DEDICATION_CONTENT.signature}
        </p>
      </div>

      {/* Resumen discreto de progreso */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-[16px] bg-[#E6DEC8]/70 px-4 py-3.5 text-center">
          <p className="font-display-serif text-[26px] leading-none font-black text-[#D63333]">
            {openedCount}/{totalDays}
          </p>
          <p className="mt-1 text-[11.5px] font-medium text-[#5B5047]">
            Días abiertos
          </p>
        </div>

        <div className="rounded-[16px] bg-[#68B684]/25 px-4 py-3.5 text-center">
          <p className="font-display-serif text-[26px] leading-none font-black text-[#145338]">
            {redeemedCount}
          </p>
          <p className="mt-1 text-[11.5px] font-medium text-[#145338]">
            Vales canjeados
          </p>
        </div>
      </div>

      {/* Controles secundarios de navegación y modo prueba */}
      <div className="mt-6 flex flex-col gap-2">
        <button
          type="button"
          onClick={onRevisitWelcome}
          className="tactile-press flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4C9B1] bg-transparent px-4 text-[13px] font-medium text-[#4D433C] hover:bg-black/3"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Volver a la portada
        </button>

        <button
          type="button"
          onClick={onToggleDevPreview}
          aria-label={
            devPreview
              ? 'Desactivar modo prueba'
              : 'Activar modo prueba para ver los 24 días'
          }
          className="tactile-press flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[12px] font-medium text-[#6F645B] hover:text-[#145338]"
        >
          {devPreview ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              .
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              .
            </>
          )}
        </button>
      </div>
    </motion.section>
  );
};
