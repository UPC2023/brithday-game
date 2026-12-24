import React, { useMemo, useState } from 'react';
import twilightRoomBg from '../../assets/images/twilight_party_room_1798103196195.jpg';
import { sound } from '../../utils/audio';

const BUNTING_COLORS = ['#f43f5e', '#fbbf24', '#38bdf8', '#c084fc', '#fb7185', '#34d399'];

const BuntingGarland: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 260 110"
    className={`w-full h-auto block pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    <path
      d="M -6 14 Q 128 84 266 28"
      fill="none"
      stroke="rgba(255, 240, 200, 0.72)"
      strokeWidth="2"
      strokeDasharray="5 3"
    />
    {[
      { x: 24, y: 29, rot: 14, color: BUNTING_COLORS[0] },
      { x: 64, y: 43, rot: 9, color: BUNTING_COLORS[1] },
      { x: 106, y: 50, rot: 3, color: BUNTING_COLORS[2] },
      { x: 148, y: 50, rot: -3, color: BUNTING_COLORS[3] },
      { x: 190, y: 45, rot: -8, color: BUNTING_COLORS[4] },
      { x: 230, y: 36, rot: -12, color: BUNTING_COLORS[5] },
    ].map((flag, idx) => (
      <g key={idx} transform={`translate(${flag.x}, ${flag.y}) rotate(${flag.rot})`}>
        <polygon
          points="-17,0 17,0 0,34"
          fill={flag.color}
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.2"
        />
        <circle cx="0" cy="7" r="2.2" fill="rgba(255,255,255,0.4)" />
      </g>
    ))}
  </svg>
);

const SideBalloonCluster: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const [bouncing, setBouncing] = useState(false);

  const handleTap = () => {
    sound.playPop();
    setBouncing(true);
    setTimeout(() => setBouncing(false), 650);
  };

  const isLeft = side === 'left';

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label={isLeft ? '轻点左侧气球' : '轻点右侧气球'}
      className={`pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 rounded-full transition-transform ${
        bouncing ? 'scale-110 -translate-y-2' : isLeft ? 'card-balloon-left' : 'card-balloon-right'
      }`}
    >
      <svg viewBox="0 0 130 280" className="w-20 sm:w-28 md:w-32 h-auto drop-shadow-xl" aria-hidden="true">
        {/* Strings */}
        <path
          d={
            isLeft
              ? 'M 42 126 Q 58 195 36 272 M 86 104 Q 76 185 48 272 M 58 176 Q 54 222 44 272'
              : 'M 88 126 Q 72 195 94 272 M 44 104 Q 54 185 82 272 M 72 176 Q 76 222 86 272'
          }
          stroke="rgba(255, 226, 150, 0.72)"
          strokeWidth="1.8"
          fill="none"
        />
        {/* Back balloon */}
        <g transform={isLeft ? 'translate(84, 72)' : 'translate(46, 72)'}>
          <ellipse cx="0" cy="0" rx="28" ry="34" fill={isLeft ? '#f472b6' : '#38bdf8'} />
          <ellipse cx="-9" cy="-12" rx="6" ry="11" fill="#ffffff" opacity="0.32" transform="rotate(-22 -9 -12)" />
          <polygon points="-4,33 4,33 0,39" fill={isLeft ? '#db2777' : '#0284c7'} />
        </g>
        {/* Front primary balloon */}
        <g transform={isLeft ? 'translate(42, 92)' : 'translate(88, 92)'}>
          <ellipse cx="0" cy="0" rx="30" ry="36" fill={isLeft ? '#fbbf24' : '#f43f5e'} />
          <ellipse cx="-10" cy="-13" rx="6.5" ry="12" fill="#ffffff" opacity="0.36" transform="rotate(-20 -10 -13)" />
          <polygon points="-4,35 4,35 0,41" fill={isLeft ? '#d97706' : '#be123c'} />
        </g>
        {/* Lower heart accent balloon */}
        <g transform={isLeft ? 'translate(58, 148)' : 'translate(72, 148)'}>
          <path
            d="M 0,-8 C -16,-22 -26,-6 -26,8 C -26,22 -10,32 0,41 C 10,32 26,22 26,8 C 26,-6 16,-22 0,-8 Z"
            fill={isLeft ? '#c084fc' : '#ffd166'}
          />
          <ellipse cx="-9" cy="4" rx="4.5" ry="7" fill="#ffffff" opacity="0.3" transform="rotate(-24 -9 4)" />
        </g>
      </svg>
    </button>
  );
};

export const CardSceneryBackdrop: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 6.4 + (idx % 3) * 2.1) % 96}%`,
        delay: `${(idx * 1.15) % 10}s`,
        duration: `${13 + (idx % 5) * 2.8}s`,
        size: idx % 3 === 0 ? 11 : idx % 3 === 1 ? 8 : 6,
        color: idx % 4 === 0 ? '#ffd166' : idx % 4 === 1 ? '#fda4af' : idx % 4 === 2 ? '#e9d5ff' : '#fff8f2',
        isHeart: idx % 4 === 1,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden bg-[#141852]">
      {/* Illustrated Twilight Bedroom Backdrop (Happy-Birthday-Card inspired) */}
      {!imgFailed && (
        <img
          src={twilightRoomBg}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center opacity-75"
        />
      )}

      {/* Fallback & atmospheric radial vignette matching #141852 stage framing */}
      <div
        className="absolute inset-0"
        style={{
          background: imgFailed
            ? 'radial-gradient(circle at 50% 35%, #242a75 0%, #141852 55%, #090b2a 100%)'
            : 'radial-gradient(circle at 50% 36%, rgba(20, 24, 82, 0.16) 0%, rgba(16, 18, 58, 0.56) 62%, rgba(7, 9, 30, 0.88) 100%)',
        }}
      />

      {/* Ambient Floating Stardust & Hearts (birthday-surprise inspired) */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="card-particle-rise absolute bottom-0 select-none"
            style={{
              left: p.left,
              animationDuration: p.duration,
              animationDelay: p.delay,
              color: p.color,
              fontSize: `${p.size}px`,
            }}
            aria-hidden="true"
          >
            {p.isHeart ? '♥' : '✦'}
          </span>
        ))}
      </div>
    </div>
  );
};

export const CardTopDecorations: React.FC = () => (
  <div className="pointer-events-none select-none absolute inset-x-0 top-0 z-10 overflow-hidden">
    {/* 4-Panel Bunting Flag Garland (2 on mobile, 4 on md+ matching Happy-Birthday-Card layout) */}
    <div className="grid grid-cols-2 md:grid-cols-4 items-start -mt-1">
      <BuntingGarland className="hidden md:block" />
      <BuntingGarland flip />
      <BuntingGarland />
      <BuntingGarland flip className="hidden md:block" />
    </div>

    {/* Side Swaying Balloons anchored below top header */}
    <div className="hidden sm:flex items-start justify-between px-1 sm:px-3 md:px-6 -mt-6 md:-mt-12">
      <SideBalloonCluster side="left" />
      <SideBalloonCluster side="right" />
    </div>
  </div>
);
