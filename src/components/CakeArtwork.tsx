import React from 'react';
import { CakeDesign, CakeFlavor } from '../types/game';

interface CakeArtworkProps {
  design: CakeDesign;
  litCandles: boolean[];
  blowIntensity: number;
  isWishing: boolean;
}

const FLAVOR_PALETTE: Record<
  CakeFlavor,
  {
    bottom: string;
    bottomStroke: string;
    mid: string;
    midStroke: string;
    top: string;
    topStroke: string;
    icing: string;
    icingStroke: string;
    icingHighlight: string;
    drip: string;
  }
> = {
  chocolate: {
    bottom: '#5d4037',
    bottomStroke: '#3e2723',
    mid: '#6d4c41',
    midStroke: '#4e342e',
    top: '#795548',
    topStroke: '#4e342e',
    icing: '#fff4df',
    icingStroke: '#e6d3b3',
    icingHighlight: '#fffbf2',
    drip: '#fff4df',
  },
  vanilla: {
    bottom: '#f5d7a3',
    bottomStroke: '#c9a15b',
    mid: '#fae2b8',
    midStroke: '#d4af6a',
    top: '#fff0d4',
    topStroke: '#d4af6a',
    icing: '#fffdf7',
    icingStroke: '#eadbc2',
    icingHighlight: '#ffffff',
    drip: '#fff8ec',
  },
  berry: {
    bottom: '#ec4899',
    bottomStroke: '#be185d',
    mid: '#f472b6',
    midStroke: '#db2777',
    top: '#f9a8d4',
    topStroke: '#db2777',
    icing: '#fff5f8',
    icingStroke: '#f5d0de',
    icingHighlight: '#ffffff',
    drip: '#ffe4ed',
  },
};

const getCandlePositions = (count: 1 | 3 | 5): Array<{ x: number; h: number; main?: boolean }> => {
  if (count === 1) return [{ x: 0, h: 38, main: true }];
  if (count === 3) {
    return [
      { x: -16, h: 30 },
      { x: 0, h: 38, main: true },
      { x: 16, h: 30 },
    ];
  }
  return [
    { x: -24, h: 27 },
    { x: -12, h: 32 },
    { x: 0, h: 38, main: true },
    { x: 12, h: 32 },
    { x: 24, h: 27 },
  ];
};

export const CakeArtwork: React.FC<CakeArtworkProps> = ({
  design,
  litCandles,
  blowIntensity,
  isWishing,
}) => {
  const pal = FLAVOR_PALETTE[design.flavor];
  const isCool = design.glowTheme === 'starlight';
  const hasTopping = (t: CakeDesign['toppings'][number]) => design.toppings.includes(t);

  // Flame colors matching Besokus/BirthdayCake warm gold vs cool ice-blue palette
  const flameOuter = isCool ? '#2266ff' : '#ff4500';
  const flameMid = isCool ? '#66aaff' : '#ff9900';
  const flameInner = isCool ? '#e0f2fe' : '#fef08a';
  const glowColor = isCool ? '#60a5fa' : '#f59e0b';
  const smokeColor = isCool ? '#a0c4ff' : '#e2e8f0';

  const candlePositions = getCandlePositions(design.candleCount);
  const flameSkewX = blowIntensity * 40;

  return (
    <g id="decor_main_cake" transform="translate(500, 442)">
      {/* Ambient shimmering starlight dust aura (Besokus/BirthdayCake inspired) */}
      {(isWishing || hasTopping('gold')) && (
        <g opacity={isWishing ? 0.85 : 0.45} pointerEvents="none">
          {[
            { cx: -112, cy: -86, r: 2.2 },
            { cx: -94, cy: -148, r: 1.8 },
            { cx: -68, cy: -196, r: 2.4 },
            { cx: 74, cy: -192, r: 2 },
            { cx: 98, cy: -142, r: 2.6 },
            { cx: 114, cy: -74, r: 2 },
            { cx: -84, cy: -28, r: 1.6 },
            { cx: 88, cy: -34, r: 1.8 },
          ].map((d, i) => (
            <circle
              key={`dust_${i}`}
              cx={d.cx}
              cy={d.cy}
              r={d.r}
              fill={isCool ? '#aaddff' : '#ffd700'}
              filter="url(#softGlow)"
            />
          ))}
        </g>
      )}

      {/* Platter Cast Shadow */}
      <ellipse cx="0" cy="8" rx="106" ry="22" fill="#1d110a" opacity="0.46" />

      {/* Realistic Layered Metallic Platter (patrick-paul/happybirthday + Besokus gold rim) */}
      <ellipse
        cx="0"
        cy="3"
        rx="102"
        ry="20"
        fill={isCool ? '#94a3b8' : '#b45309'}
      />
      <ellipse
        cx="0"
        cy="0"
        rx="100"
        ry="18"
        fill={isCool ? '#e2e8f0' : '#ffd166'}
        stroke={isCool ? '#cbd5e1' : '#d97706'}
        strokeWidth="2"
      />
      <ellipse
        cx="0"
        cy="-2"
        rx="91"
        ry="14"
        fill={isCool ? '#f8fafc' : '#fef08a'}
      />

      {/* === TIER 1: BOTTOM TIER === */}
      <path
        d="M -82 -66 L -82 -10 Q 0 6 82 -10 L 82 -66 Z"
        fill={pal.bottom}
        stroke={pal.bottomStroke}
        strokeWidth="2"
      />
      {/* Subtle cylindrical highlight shading */}
      <path
        d="M -60 -62 L -60 -6 Q -28 -2 -18 -2 L -18 -60 Z"
        fill="#ffffff"
        opacity="0.08"
      />

      {/* Bottom Tier Creamy Icing & Cascading Rounded Drips (patrick-paul/happybirthday inspired) */}
      <path
        d="M -82 -66
           L -82 -50 Q -72 -32 -62 -52
           Q -50 -60 -42 -42 Q -33 -22 -24 -44
           Q -14 -58 -6 -48 Q 4 -24 14 -48
           Q 24 -56 34 -42 Q 44 -28 52 -46
           Q 64 -58 72 -44 Q 78 -36 82 -50
           L 82 -66 Q 0 -52 -82 -66 Z"
        fill={pal.drip}
        stroke={pal.icingStroke}
        strokeWidth="1.2"
      />
      <ellipse cx="0" cy="-66" rx="82" ry="15" fill={pal.icing} stroke={pal.icingStroke} strokeWidth="1.5" />

      {/* Continuous ring of whipped cream pearls at base (Besokus CREAM) */}
      {hasTopping('cream') &&
        [-78, -69, -60, -50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50, 60, 69, 78].map((bx, i) => {
          const norm = bx / 78;
          const cy = -7 + 5 * (1 - norm * norm);
          return (
            <g key={`t1_pearl_${i}`} transform={`translate(${bx}, ${cy})`}>
              <circle cx="0" cy="0" r="4.8" fill="#fffdf8" stroke="#e2d9c8" strokeWidth="0.9" />
              <circle cx="-1.3" cy="-1.4" r="1.4" fill="#ffffff" />
            </g>
          );
        })}

      {/* Golden Truffle / Gift Cubes on Tier 1 (Besokus GOLD_BOX) */}
      {hasTopping('gold') &&
        [-64, -22, 22, 64].map((gx, i) => (
          <g key={`t1_gold_${i}`} transform={`translate(${gx}, -22) rotate(${i % 2 === 0 ? -8 : 8})`}>
            <rect x="-5.5" y="-5.5" width="11" height="11" rx="1.8" fill="#ffd166" stroke="#b45309" strokeWidth="1" />
            <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#fff8d6" strokeWidth="1.4" opacity="0.8" />
            <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#fff8d6" strokeWidth="1.4" opacity="0.8" />
          </g>
        ))}

      {/* Chocolate Squares on Tier 1 (Besokus CHOCO) */}
      {hasTopping('choco') &&
        [-44, 0, 44].map((cx, i) => (
          <g key={`t1_choco_${i}`} transform={`translate(${cx}, -26) rotate(${i === 1 ? 6 : -10})`}>
            <rect x="-6" y="-4.5" width="12" height="9" rx="1.5" fill="#4e342e" stroke="#2c1b18" strokeWidth="0.9" />
            <line x1="-4" y1="-2" x2="4" y2="-2" stroke="#8d6e63" strokeWidth="1" opacity="0.65" />
          </g>
        ))}

      {/* === TIER 2: MIDDLE TIER === */}
      <path
        d="M -60 -122 L -60 -66 Q 0 -53 60 -66 L 60 -122 Z"
        fill={pal.mid}
        stroke={pal.midStroke}
        strokeWidth="2"
      />
      <path
        d="M -42 -118 L -42 -63 Q -22 -59 -12 -59 L -12 -116 Z"
        fill="#ffffff"
        opacity="0.09"
      />

      {/* Middle Tier Drip Icing */}
      <path
        d="M -60 -122
           L -60 -106 Q -48 -90 -38 -108
           Q -26 -116 -16 -98 Q -8 -84 2 -102
           Q 12 -114 22 -96 Q 32 -86 42 -104
           Q 52 -114 60 -102
           L 60 -122 Q 0 -110 -60 -122 Z"
        fill={pal.drip}
        stroke={pal.icingStroke}
        strokeWidth="1.2"
      />
      <ellipse cx="0" cy="-122" rx="60" ry="12" fill={pal.icing} stroke={pal.icingStroke} strokeWidth="1.5" />

      {/* Ruby Berries & Cherries on Tier 1 rim (Besokus FRUIT) */}
      {hasTopping('fruit') &&
        [-64, -46, -28, 28, 46, 64].map((fx, i) => (
          <g key={`t1_fruit_${i}`} transform={`translate(${fx}, ${-62 + Math.abs(fx) * 0.04})`}>
            <path d="M 0 -4 Q 2 -9 5 -10" stroke="#15803d" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <circle cx="0" cy="0" r="5" fill="#cc0022" stroke="#7f1d1d" strokeWidth="0.9" />
            <circle cx="-1.6" cy="-1.6" r="1.4" fill="#ffffff" opacity="0.88" />
          </g>
        ))}

      {/* Gold Leaf & Pearls on Tier 2 */}
      {hasTopping('gold') &&
        [-40, -14, 14, 40].map((gx, i) => (
          <polygon
            key={`t2_star_${i}`}
            points="0,-5 1.5,-1.5 5,-1.5 2,0.8 3.2,4.5 0,2.2 -3.2,4.5 -2,0.8 -5,-1.5 -1.5,-1.5"
            transform={`translate(${gx}, -80)`}
            fill="#ffd166"
            stroke="#b45309"
            strokeWidth="0.7"
          />
        ))}

      {/* === TIER 3: TOP TIER === */}
      <path
        d="M -39 -166 L -39 -122 Q 0 -113 39 -122 L 39 -166 Z"
        fill={pal.top}
        stroke={pal.topStroke}
        strokeWidth="2"
      />
      <path
        d="M -28 -163 L -28 -120 Q -14 -117 -6 -117 L -6 -162 Z"
        fill="#ffffff"
        opacity="0.11"
      />

      {/* Top Tier Icing + Smooth Rounded Drips */}
      <path
        d="M -39 -166
           L -39 -153 Q -29 -140 -20 -154
           Q -10 -160 -2 -144 Q 6 -136 14 -152
           Q 24 -160 32 -146 Q 36 -141 39 -152
           L 39 -166 Q 0 -157 -39 -166 Z"
        fill={pal.drip}
        stroke={pal.icingStroke}
        strokeWidth="1.2"
      />
      <ellipse cx="0" cy="-166" rx="39" ry="9" fill={pal.icingHighlight} stroke={pal.icingStroke} strokeWidth="1.4" />

      {/* Whipped Rosettes on Top Rim (Besokus CREAM) */}
      {hasTopping('cream') &&
        [-31, -16, 16, 31].map((rx, i) => (
          <g key={`t3_rosette_${i}`} transform={`translate(${rx}, -169)`}>
            <ellipse cx="0" cy="0" rx="5.5" ry="3.5" fill="#fffdf8" stroke="#e2d9c8" strokeWidth="0.9" />
            <path d="M -3 0 Q 0 -5 3 0" stroke="#ffffff" strokeWidth="1.4" fill="none" />
          </g>
        ))}

      {/* Chocolate shavings on Tier 2 rim (Besokus CHOCO) */}
      {hasTopping('choco') &&
        [-44, -22, 22, 44].map((cx, i) => (
          <rect
            key={`t2_choco_${i}`}
            x="-4"
            y="-4"
            width="8"
            height="8"
            rx="1.2"
            transform={`translate(${cx}, -122) rotate(${i % 2 === 0 ? 18 : -16})`}
            fill="#4e342e"
            stroke="#2c1b18"
            strokeWidth="0.8"
          />
        ))}

      {/* Candy Cane Swirls on Tier 2/3 edges (Besokus CANE) */}
      {hasTopping('cane') &&
        [
          { x: -46, y: -120, flip: false },
          { x: 46, y: -120, flip: true },
        ].map((c, i) => (
          <g
            key={`cane_${i}`}
            transform={`translate(${c.x}, ${c.y}) scale(${c.flip ? -1 : 1}, 1)`}
          >
            <path
              d="M 0 0 L 0 -22 C 0 -30 12 -30 12 -22"
              fill="none"
              stroke="#ffffff"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 0 0 L 0 -22 C 0 -30 12 -30 12 -22"
              fill="none"
              stroke="#e11d48"
              strokeWidth="4.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </g>
        ))}

      {/* Top Ruby Berries flanking the candles (Besokus FRUIT) */}
      {hasTopping('fruit') &&
        [-30, 30].map((fx, i) => (
          <g key={`t3_fruit_${i}`} transform={`translate(${fx}, -167)`}>
            <circle cx="0" cy="0" r="4.8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.8" />
            <circle cx="-1.5" cy="-1.5" r="1.3" fill="#ffffff" opacity="0.85" />
          </g>
        ))}

      {/* Golden Candle Holder Collar at center top (Besokus createCandleTopper!) */}
      <ellipse
        cx="0"
        cy="-170"
        rx={design.candleCount === 1 ? 10 : design.candleCount === 3 ? 24 : 31}
        ry="4.5"
        fill={isCool ? '#94a3b8' : '#d97706'}
        opacity="0.7"
      />

      {/* Dynamic Candles with Individual Lit/Smoke States (patrick-paul + Besokus flames) */}
      {candlePositions.map((cnd, cIdx) => {
        const isThisLit = litCandles[cIdx] ?? false;
        const scaleY = isThisLit ? Math.max(0.22, 1 - blowIntensity * 0.72) : 0;

        return (
          <g key={`candle_${cIdx}`} transform={`translate(${cnd.x}, -170)`}>
            {/* Candle body with spiral stripes */}
            <rect
              x="-3.2"
              y={-cnd.h}
              width="6.4"
              height={cnd.h}
              rx="1.6"
              fill={isCool ? '#e0f2fe' : '#b91c1c'}
              stroke={isCool ? '#38bdf8' : '#7f1d1d'}
              strokeWidth="0.9"
            />
            <line
              x1="-2.4"
              y1={-cnd.h + 3}
              x2="2.4"
              y2={-cnd.h + 9}
              stroke={isCool ? '#0284c7' : '#ffffff'}
              strokeWidth="1.2"
            />
            <line
              x1="-2.4"
              y1={-cnd.h + 12}
              x2="2.4"
              y2={-cnd.h + 18}
              stroke={isCool ? '#0284c7' : '#ffffff'}
              strokeWidth="1.2"
            />
            {cnd.h >= 32 && (
              <line
                x1="-2.4"
                y1={-cnd.h + 21}
                x2="2.4"
                y2={-cnd.h + 27}
                stroke={isCool ? '#0284c7' : '#ffffff'}
                strokeWidth="1.2"
              />
            )}

            {/* Wick */}
            <line x1="0" y1={-cnd.h} x2="0" y2={-cnd.h - 5} stroke="#292524" strokeWidth="1.4" />

            {/* Multi-layer Animated Flame (Warm Gold vs Ice-Blue Starlight) */}
            {isThisLit && (
              <g
                style={{
                  transformOrigin: `0px ${-cnd.h - 5}px`,
                  transform: `skewX(${flameSkewX + (cIdx - (candlePositions.length - 1) / 2) * 1.6}deg) scaleY(${
                    scaleY * (cnd.main ? 1.06 : 0.94)
                  })`,
                  transition: 'transform 0.08s ease-out',
                }}
              >
                <circle
                  cx="0"
                  cy={-cnd.h - 14}
                  r={cnd.main ? 24 : 16}
                  fill={glowColor}
                  opacity="0.38"
                  filter="url(#candleGlow)"
                />
                <path
                  d={`M 0 ${-cnd.h - 24} Q -6.5 ${-cnd.h - 12} 0 ${-cnd.h - 4} Q 6.5 ${-cnd.h - 12} 0 ${-cnd.h - 24} Z`}
                  fill={flameOuter}
                />
                <path
                  d={`M 0 ${-cnd.h - 19} Q -4 ${-cnd.h - 11} 0 ${-cnd.h - 5.5} Q 4 ${-cnd.h - 11} 0 ${-cnd.h - 19} Z`}
                  fill={flameMid}
                />
                <ellipse cx="0" cy={-cnd.h - 9.5} rx="1.8" ry="3.2" fill={flameInner} />
              </g>
            )}

            {/* Rising Smoke Wisp when extinguished */}
            {!isThisLit && (
              <g opacity="0.72" filter="url(#softGlow)">
                <circle cx="0" cy={-cnd.h - 9} r="5.2" fill={smokeColor} />
                <circle
                  cx={cIdx % 2 === 0 ? -3.5 : 3.5}
                  cy={-cnd.h - 18}
                  r="4.2"
                  fill={smokeColor}
                  opacity="0.55"
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
