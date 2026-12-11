import React from 'react';

interface Props {
  className?: string;
}

/**
 * Ilustración editorial de pino nevado con esferas rojas brillantes y estrella,
 * diseñada en capas orgánicas para integrarse sobre papel crema (#F4F1E8).
 */
export const ChristmasTreeIllustration: React.FC<Props> = ({
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 300 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Árbol de Navidad nevado con esferas rojas"
    >
      <defs>
        <radialGradient id="paperHalo" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#E6DCC6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F4F1E8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="baubleRed" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF7A73" />
          <stop offset="38%" stopColor="#D63333" />
          <stop offset="100%" stopColor="#7C141B" />
        </radialGradient>
        <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A3228" />
          <stop offset="55%" stopColor="#6B4A3B" />
          <stop offset="100%" stopColor="#3B251D" />
        </linearGradient>
        <linearGradient id="pineDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B5C3F" />
          <stop offset="100%" stopColor="#0E3825" />
        </linearGradient>
        <linearGradient id="pineMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#266D4B" />
          <stop offset="100%" stopColor="#144A31" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="3"
            floodColor="#1B140E"
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      {/* Halo cálido en papel detrás del árbol */}
      <ellipse cx="150" cy="180" rx="126" ry="134" fill="url(#paperHalo)" />

      {/* Sombra proyectada en la base */}
      <ellipse cx="150" cy="316" rx="58" ry="9" fill="#CFC4AE" opacity="0.7" />
      <ellipse cx="150" cy="315" rx="34" ry="5" fill="#B5A88F" opacity="0.6" />

      {/* Tronco */}
      <path
        d="M141 278h18l3 36c0 2-24 2-24 0l3-36z"
        fill="url(#trunkGrad)"
      />

      {/* Base del pino — Capa 5 (más ancha) */}
      <path
        d="M150 202 C118 228 74 252 44 268 C60 276 74 274 84 282 C98 286 112 280 124 287 C138 292 162 292 176 287 C188 280 202 286 216 282 C226 274 240 276 256 268 C226 252 182 228 150 202Z"
        fill="url(#pineDark)"
      />
      {/* Nieve en Capa 5 */}
      <path
        d="M52 266 C66 264 78 272 90 270 C100 268 108 277 121 274 C132 271 141 279 152 278 C164 277 174 270 186 275 C198 278 208 269 221 272 C231 273 240 266 249 266 C230 256 205 244 185 234 C172 248 158 256 150 254 C138 256 122 246 112 235 C92 245 72 256 52 266Z"
        fill="#F8F6F0"
        opacity="0.88"
      />

      {/* Capa 4 */}
      <path
        d="M150 156 C122 184 82 212 58 232 C74 239 88 236 98 244 C112 249 124 242 136 248 C147 253 153 253 164 248 C176 242 188 249 202 244 C212 236 226 239 242 232 C218 212 178 184 150 156Z"
        fill="url(#pineMid)"
      />
      <path
        d="M65 230 C82 226 94 236 106 234 C118 231 128 241 140 237 C148 235 156 238 166 237 C178 235 186 242 198 236 C210 231 222 236 235 229 C214 214 186 194 166 178 C156 196 144 196 134 179 C112 196 86 214 65 230Z"
        fill="#FAF8F3"
        opacity="0.9"
      />

      {/* Capa 3 */}
      <path
        d="M150 116 C126 142 92 170 72 190 C86 197 98 193 108 201 C120 206 132 200 142 205 C148 208 152 208 158 205 C168 200 180 206 192 201 C202 193 214 197 228 190 C208 170 174 142 150 116Z"
        fill="url(#pineDark)"
      />
      <path
        d="M80 187 C94 184 106 194 116 191 C126 188 136 197 148 194 C158 193 168 198 178 192 C188 188 202 195 219 187 C200 171 178 151 163 137 C154 154 146 154 137 137 C121 152 99 170 80 187Z"
        fill="#F8F6F0"
        opacity="0.9"
      />

      {/* Capa 2 */}
      <path
        d="M150 78 C130 104 104 130 88 148 C100 154 112 151 120 158 C132 162 142 157 150 161 C158 157 168 162 180 158 C188 151 200 154 212 148 C196 130 170 104 150 78Z"
        fill="url(#pineMid)"
      />
      <path
        d="M95 145 C108 143 118 151 128 148 C138 146 144 152 150 151 C156 152 162 146 172 148 C182 151 192 143 205 145 C191 131 171 112 160 100 C154 113 146 113 140 100 C128 113 109 131 95 145Z"
        fill="#FAF8F3"
        opacity="0.92"
      />

      {/* Copa superior */}
      <path
        d="M150 46 C137 69 118 93 105 110 C116 115 126 112 134 118 C142 121 147 118 150 120 C153 118 158 121 166 118 C174 112 184 115 195 110 C182 93 163 69 150 46Z"
        fill="url(#pineDark)"
      />
      <path
        d="M113 107 C124 104 132 111 141 109 C146 108 154 108 159 109 C168 111 176 104 187 107 C175 94 162 76 150 56 C138 76 125 94 113 107Z"
        fill="#FAF8F3"
        opacity="0.92"
      />

      {/* Micro ramitas / acículas oscuras para textura */}
      <g stroke="#0A2B1B" strokeWidth="1.2" strokeLinecap="round" opacity="0.45">
        <path d="M128 134l-6 5M172 134l6 5" />
        <path d="M110 174l-8 6M190 174l8 6" />
        <path d="M96 218l-8 7M204 218l8 7" />
        <path d="M84 258l-9 7M216 258l9 7" />
      </g>

      {/* Estrella roja en la cima */}
      <g filter="url(#softShadow)">
        <path
          d="M150 21 L154.2 31.8 L165.8 32.4 L156.8 39.6 L159.8 50.8 L150 44.4 L140.2 50.8 L143.2 39.6 L134.2 32.4 L145.8 31.8 Z"
          fill="#D63333"
          stroke="#8C1A20"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M150 24 L152.5 31 L147.5 33 Z"
          fill="#FF948E"
          opacity="0.65"
        />
      </g>

      {/* Esferas rojas brillantes distribuidas orgánicamente */}
      {[
        { cx: 147, cy: 89, r: 6.2 },
        { cx: 164, cy: 112, r: 5.8 },
        { cx: 129, cy: 124, r: 6.5 },
        { cx: 152, cy: 144, r: 7.2 },
        { cx: 184, cy: 156, r: 6.4 },
        { cx: 111, cy: 168, r: 7.4 },
        { cx: 144, cy: 186, r: 7.6 },
        { cx: 196, cy: 196, r: 7.8 },
        { cx: 92, cy: 214, r: 7.6 },
        { cx: 164, cy: 224, r: 8.2 },
        { cx: 126, cy: 244, r: 8.6 },
        { cx: 214, cy: 244, r: 8.0 },
        { cx: 74, cy: 258, r: 7.4 },
        { cx: 176, cy: 268, r: 8.4 },
      ].map((b, i) => (
        <g key={i} filter="url(#softShadow)">
          {/* Gancho dorado */}
          <rect
            x={b.cx - 1.6}
            y={b.cy - b.r - 2.2}
            width="3.2"
            height="2.6"
            rx="0.8"
            fill="#C7A66B"
          />
          {/* Cuerpo esfera */}
          <circle cx={b.cx} cy={b.cy} r={b.r} fill="url(#baubleRed)" />
          {/* Brillo especular */}
          <ellipse
            cx={b.cx - b.r * 0.34}
            cy={b.cy - b.r * 0.34}
            rx={b.r * 0.28}
            ry={b.r * 0.18}
            transform={`rotate(-30 ${b.cx - b.r * 0.34} ${b.cy - b.r * 0.34})`}
            fill="#FFFFFF"
            opacity="0.72"
          />
        </g>
      ))}
    </svg>
  );
};
