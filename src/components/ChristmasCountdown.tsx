import React, { useEffect, useState } from 'react';
import { getCountdownToChristmas } from '../lib/advent';

interface ChristmasCountdownProps {
  onSecretHeaderTap: () => void;
}

export const ChristmasCountdown: React.FC<ChristmasCountdownProps> = ({
  onSecretHeaderTap,
}) => {
  const [countdown, setCountdown] = useState(() => getCountdownToChristmas());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownToChristmas());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={onSecretHeaderTap}
        className="font-display-serif cursor-default text-[19px] font-bold tracking-[-0.02em] text-[#D63333] select-none focus:outline-none"
      >
        {countdown.isChristmas ? 'Feliz Navidad' : 'Para Navidad'}
      </button>

      <div
        className="mt-2 flex items-start justify-center gap-1.5 select-none sm:gap-2"
        aria-label={`Faltan ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos para Navidad`}
      >
        <div className="flex flex-col items-center">
          <span className="font-display-serif min-w-[44px] text-[34px] leading-[0.9] font-black text-[#D63333] tabular-nums sm:min-w-[50px] sm:text-[38px]">
            {countdown.days}
          </span>
          <span className="font-editorial-script mt-0.5 text-[19px] leading-none text-[#145338] sm:text-[21px]">
            días
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-display-serif mt-0.5 text-[26px] leading-[0.9] font-black text-[#D63333] sm:text-[30px]"
        >
          :
        </span>

        <div className="flex flex-col items-center">
          <span className="font-display-serif min-w-[44px] text-[34px] leading-[0.9] font-black text-[#D63333] tabular-nums sm:min-w-[50px] sm:text-[38px]">
            {countdown.hours}
          </span>
          <span className="font-editorial-script mt-0.5 text-[19px] leading-none text-[#145338] sm:text-[21px]">
            horas
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-display-serif mt-0.5 text-[26px] leading-[0.9] font-black text-[#D63333] sm:text-[30px]"
        >
          :
        </span>

        <div className="flex flex-col items-center">
          <span className="font-display-serif min-w-[44px] text-[34px] leading-[0.9] font-black text-[#D63333] tabular-nums sm:min-w-[50px] sm:text-[38px]">
            {countdown.minutes}
          </span>
          <span className="font-editorial-script mt-0.5 text-[19px] leading-none text-[#145338] sm:text-[21px]">
            minutos
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-display-serif mt-0.5 text-[26px] leading-[0.9] font-black text-[#D63333] sm:text-[30px]"
        >
          :
        </span>

        <div className="flex flex-col items-center">
          <span className="font-display-serif min-w-[44px] text-[34px] leading-[0.9] font-black text-[#D63333] tabular-nums sm:min-w-[50px] sm:text-[38px]">
            {countdown.seconds}
          </span>
          <span className="font-editorial-script mt-0.5 text-[19px] leading-none text-[#145338] sm:text-[21px]">
            segundos
          </span>
        </div>
      </div>
    </>
  );
};
