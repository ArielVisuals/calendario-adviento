import React from 'react';
import type { CharmType } from '../../types/advent';

interface CharmProps {
  type: CharmType;
  className?: string;
}

/**
 * Dijes navideños ilustrados que sobresalen sutilmente de las tarjetas Bento,
 * inspirados en los detalles físicos de la referencia editorial.
 */
export const HolidayCharm: React.FC<CharmProps> = ({ type, className = '' }) => {
  switch (type) {
    case 'gingerbread':
      return (
        <svg
          viewBox="0 0 80 94"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <filter id="charmShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3"
                floodColor="#1B140E"
                floodOpacity="0.28"
              />
            </filter>
            <radialGradient id="gingerGrad" cx="40%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#BA7A42" />
              <stop offset="100%" stopColor="#854E22" />
            </radialGradient>
          </defs>
          <g filter="url(#charmShadow)">
            {/* Silueta galleta */}
            <path
              d="M40 8c-8.5 0-15 6.4-15 14.5 0 4.8 2.4 9 6 11.6L14.5 38c-4.2 1-6.8 5-5.8 9.1 1 4.1 5 6.6 9.1 5.6l10.2-2.4v14l-7 17.5c-1.5 3.9.4 8.3 4.3 9.8 3.9 1.5 8.3-.4 9.8-4.3l4.9-12.3 4.9 12.3c1.5 3.9 5.9 5.8 9.8 4.3 3.9-1.5 5.8-5.9 4.3-9.8l-7-17.5v-14l10.2 2.4c4.1 1 8.1-1.5 9.1-5.6 1-4.1-1.6-8.1-5.8-9.1L49 34.1c3.6-2.6 6-6.8 6-11.6C55 14.4 48.5 8 40 8z"
              fill="url(#gingerGrad)"
              stroke="#6B3C17"
              strokeWidth="1.5"
            />
            {/* Glaseado brazos y piernas */}
            <path
              d="M17 40.5c2 2.5 2.5 6 .5 9.5M63 40.5c-2 2.5-2.5 6-.5 9.5M23 76c3-1.2 6.5-.2 9 2.2M57 76c-3-1.2-6.5-.2-9 2.2"
              stroke="#FAF6EC"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Ojos y sonrisa */}
            <circle cx="34.5" cy="20.5" r="2" fill="#FAF6EC" />
            <circle cx="45.5" cy="20.5" r="2" fill="#FAF6EC" />
            <path
              d="M34 26.5c2.2 2.8 9.8 2.8 12 0"
              stroke="#FAF6EC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Botones rojos */}
            <circle cx="40" cy="43" r="3" fill="#D63333" />
            <circle cx="40" cy="54" r="3" fill="#145338" />
          </g>
        </svg>
      );

    case 'gift':
      return (
        <svg
          viewBox="0 0 88 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <filter id="giftShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3.5"
                floodColor="#1B140E"
                floodOpacity="0.28"
              />
            </filter>
          </defs>
          <g filter="url(#giftShadow)" transform="rotate(-10 44 44)">
            {/* Caja base */}
            <rect
              x="16"
              y="32"
              width="56"
              height="40"
              rx="4"
              fill="#B92028"
              stroke="#8A1219"
              strokeWidth="1.2"
            />
            {/* Tapa */}
            <rect
              x="13"
              y="24"
              width="62"
              height="12"
              rx="3"
              fill="#D63333"
              stroke="#8A1219"
              strokeWidth="1.2"
            />
            {/* Listón vertical */}
            <rect x="39" y="24" width="10" height="48" fill="#E94E48" />
            <rect x="42" y="24" width="4" height="48" fill="#FF8780" opacity="0.4" />
            {/* Moño */}
            <path
              d="M44 25 C34 10 20 12 24 22 C27 27 38 26 44 25 Z"
              fill="#D63333"
              stroke="#8A1219"
              strokeWidth="1.2"
            />
            <path
              d="M44 25 C54 10 68 12 64 22 C61 27 50 26 44 25 Z"
              fill="#E23832"
              stroke="#8A1219"
              strokeWidth="1.2"
            />
            <circle cx="44" cy="25" r="4.5" fill="#FF5D57" stroke="#8A1219" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'santa-hat':
      return (
        <svg
          viewBox="0 0 92 78"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <filter id="hatShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3"
                floodColor="#0A1E15"
                floodOpacity="0.35"
              />
            </filter>
          </defs>
          <g filter="url(#hatShadow)">
            {/* Gorro rojo */}
            <path
              d="M16 56 C18 32 32 14 52 14 C65 14 75 24 77 36 C73 34 68 35 65 39 C64 47 68 53 68 56 Z"
              fill="#D63333"
              stroke="#8C1A20"
              strokeWidth="1.2"
            />
            <path
              d="M24 52 C27 33 38 21 51 20"
              stroke="#F26B65"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.45"
            />
            {/* Borde blanco esponjoso */}
            <rect
              x="10"
              y="52"
              width="64"
              height="16"
              rx="8"
              fill="#FAF7F0"
              stroke="#DED6C5"
              strokeWidth="1.2"
            />
            {/* Pompón */}
            <circle
              cx="74"
              cy="40"
              r="8.5"
              fill="#FAF7F0"
              stroke="#DED6C5"
              strokeWidth="1.2"
            />
          </g>
        </svg>
      );

    case 'candy-cane':
      return (
        <svg
          viewBox="0 0 64 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <filter id="caneShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3"
                floodColor="#24090B"
                floodOpacity="0.38"
              />
            </filter>
            <clipPath id="caneClip">
              <path d="M18 35 C18 19 30 10 42 12 C52 14 55 23 54 32 L54 84 C54 88 50 91 46 91 C42 91 39 88 39 84 L39 33 C39 27 35 25 32 26 C29 27 28 31 28 35 C28 39 25 41 22 41 C19 41 18 38 18 35 Z" />
            </clipPath>
          </defs>
          <g filter="url(#caneShadow)" transform="rotate(-14 36 52)">
            <g clipPath="url(#caneClip)">
              <rect x="10" y="6" width="52" height="90" fill="#FAF7F0" />
              {[0, 16, 32, 48, 64, 80, 96].map((y) => (
                <path
                  key={y}
                  d={`M8 ${y} L66 ${y - 22} L66 ${y - 13} L8 ${y + 9} Z`}
                  fill="#D63333"
                />
              ))}
            </g>
            {/* Brillo de caramelo */}
            <path
              d="M49 28 L49 82"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        </svg>
      );

    case 'ornament':
      return (
        <svg
          viewBox="0 0 64 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="27" y="10" width="10" height="7" rx="2" fill="#D5B16A" />
          <circle cx="32" cy="40" r="22" fill="#D63333" stroke="#8A1A20" strokeWidth="1.5" />
          <path d="M13 39h38" stroke="#FAF6EC" strokeWidth="2.5" strokeDasharray="4 4" />
          <ellipse cx="24" cy="30" rx="5" ry="3" transform="rotate(-30 24 30)" fill="#FFF" opacity="0.6" />
        </svg>
      );

    case 'holly':
      return (
        <svg
          viewBox="0 0 72 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M36 34 C24 22 14 26 12 36 C20 39 28 42 36 34 Z"
            fill="#145338"
            stroke="#0A2B1B"
            strokeWidth="1.2"
          />
          <path
            d="M36 34 C48 22 58 26 60 36 C52 39 44 42 36 34 Z"
            fill="#1E6B49"
            stroke="#0A2B1B"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="34" r="5" fill="#D63333" />
          <circle cx="40" cy="34" r="5" fill="#D63333" />
          <circle cx="36" cy="28" r="5" fill="#E23832" />
        </svg>
      );

    case 'cocoa':
      return (
        <svg
          viewBox="0 0 74 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path d="M28 16c0-4 4-4 4-8M40 16c0-4 4-4 4-8" stroke="#FAF6EC" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path
            d="M52 34h7c4 0 7 3 7 7s-3 7-7 7h-7"
            stroke="#FAF6EC"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="16" y="26" width="38" height="34" rx="7" fill="#FAF6EC" stroke="#D7CEBC" strokeWidth="1.5" />
          <rect x="20" y="29" width="30" height="7" rx="3.5" fill="#5C3622" />
          <circle cx="29" cy="31" r="3.5" fill="#FFF" />
          <circle cx="38" cy="32" r="3" fill="#FFF" />
        </svg>
      );

    case 'star':
    default:
      return (
        <svg
          viewBox="0 0 72 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M36 10 L42.5 26.5 L60 28 L46.5 39.5 L50.8 56.5 L36 47.2 L21.2 56.5 L25.5 39.5 L12 28 L29.5 26.5 Z"
            fill="#F4E3B2"
            stroke="#C9A255"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
