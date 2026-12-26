import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Camera } from 'lucide-react';
import { BlessingContent } from '../../types/game';
import { sound } from '../../utils/audio';

interface MedallionHeroProps {
  blessing: BlessingContent;
  photoUrl: string | null;
  onUploadPhoto: (url: string) => void;
  onCandleCheer: () => void;
}

const DEFAULT_PORTRAIT = '/assets/aistudio/image_ced6fde2.png';

export const MedallionHero: React.FC<MedallionHeroProps> = ({
  blessing,
  photoUrl,
  onUploadPhoto,
  onCandleCheer,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImgError(false);
    onUploadPhoto(url);
    e.target.value = '';
  };

  const displaySrc = photoUrl || DEFAULT_PORTRAIT;

  return (
    <section className="relative flex flex-col items-center text-center pt-10 sm:pt-14 pb-6 px-4">
      {/* Centerpiece Circular Medallion inspired by AnshumanMahato/Happy-Birthday-Card */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 18, stiffness: 120 }}
        className="relative flex items-center justify-center mb-16 sm:mb-20"
      >
        {/* Confetti Arc Burst behind the medallion */}
        <svg
          viewBox="0 0 360 360"
          className="absolute w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] pointer-events-none select-none"
          aria-hidden="true"
        >
          <path d="M 48 118 Q 36 86 64 78" fill="none" stroke="#ffd166" strokeWidth="4" strokeLinecap="round" />
          <path d="M 314 110 Q 332 76 300 66" fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
          <path d="M 36 226 Q 22 200 44 188" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 326 228 Q 344 202 320 184" fill="none" stroke="#c084fc" strokeWidth="3.5" strokeLinecap="round" />
          {[
            { cx: 78, cy: 48, r: 5, fill: '#fbbf24' },
            { cx: 282, cy: 42, r: 4.5, fill: '#34d399' },
            { cx: 24, cy: 156, r: 4, fill: '#f472b6' },
            { cx: 338, cy: 152, r: 5, fill: '#ffd166' },
            { cx: 66, cy: 274, r: 4.5, fill: '#c084fc' },
            { cx: 298, cy: 276, r: 4.5, fill: '#38bdf8' },
            { cx: 120, cy: 26, r: 3.5, fill: '#fb7185' },
            { cx: 236, cy: 24, r: 3.5, fill: '#fef08a' },
          ].map((dot, idx) => (
            <circle key={idx} cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.fill} />
          ))}
        </svg>

        {/* Soft Blush Pink Outer Halo Circle (img-back: #ffa8dc) */}
        <div
          className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full p-4 flex items-center justify-center shadow-2xl"
          style={{
            background: 'radial-gradient(circle at 38% 30%, #ffd1ea 0%, #ffa8dc 62%, #d96ab0 100%)',
            boxShadow: '0 20px 60px rgba(255, 168, 220, 0.3), 0 0 0 1px rgba(255,255,255,0.22)',
          }}
        >
          {/* Tilted Party Cap (bday-cap) */}
          <svg
            viewBox="0 0 100 100"
            className="absolute -top-11 sm:-top-14 left-1/2 -translate-x-1/2 rotate-[6deg] w-20 h-20 sm:w-24 sm:h-24 drop-shadow-lg pointer-events-none z-20"
            aria-hidden="true"
          >
            <polygon points="50,12 18,86 82,86" fill="#f43f5e" stroke="#fff8f2" strokeWidth="2" strokeLinejoin="round" />
            <path d="M 38 40 L 62 40" stroke="#ffd166" strokeWidth="6" strokeLinecap="round" />
            <path d="M 28 62 L 72 62" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
            <path d="M 21 82 Q 50 92 79 82" fill="none" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="11" r="8" fill="#ffd166" />
          </svg>

          {/* Dotted White Inner Portrait Frame (bd-pic) — Clickable to upload 1:1 photo */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="点击上传生日主角照片"
            aria-label="点击上传或更换照片"
            className="group relative w-full h-full rounded-full overflow-hidden border-[3.5px] border-dotted border-white bg-[#141852] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
          >
            {!imgError ? (
              <img
                src={displaySrc}
                alt={photoUrl ? `${blessing.recipient} 的照片` : '星光祝福插画'}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#252b78] to-[#141852] text-amber-200 px-4">
                <span className="font-card-serif text-2xl font-bold">{blessing.recipient}</span>
                <span className="text-xs text-rose-200 mt-1">{blessing.age ? blessing.age + " 岁" : "生日快乐"}</span>
              </div>
            )}

            {/* Subtle hover/tap affordance to swap photo */}
            <div className="absolute inset-x-0 bottom-0 py-2 bg-gradient-to-t from-black/75 via-black/40 to-transparent flex items-center justify-center gap-1 text-[11px] font-medium text-white/95 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <Camera className="w-3.5 h-3.5" />
              <span>{photoUrl ? '更换照片' : '换上照片'}</span>
            </div>
          </button>

          {/* Mini Celebratory Cake + 5 Flickering Candles perched at bottom rim (velas + fuego) */}
          <button
            type="button"
            onClick={() => {
              sound.playSparkle();
              onCandleCheer();
            }}
            aria-label="轻点生日蛋糕烛光"
            title="轻点蛋糕触发星光礼炮"
            className="absolute -bottom-11 sm:-bottom-12 left-1/2 -translate-x-1/2 z-20 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xl"
          >
            <div className="relative flex flex-col items-center pt-5">
              {/* 5 Candles */}
              <div className="flex items-end justify-center gap-2.5 sm:gap-3 -mb-1 relative z-10">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div key={idx} className="relative w-1.5 sm:w-2 h-6 sm:h-7 bg-white rounded-t-sm shadow-xs overflow-visible">
                    <span className="absolute top-1.5 inset-x-0 h-0.5 bg-rose-400/70" />
                    <span className="absolute top-3.5 inset-x-0 h-0.5 bg-rose-400/70" />
                    <span
                      className="card-flame-flicker absolute -top-3.5 left-1/2 w-2.5 h-3.5 rounded-full bg-amber-300"
                      style={{
                        animationDelay: `${idx * 0.14}s`,
                        boxShadow: '0 0 12px rgba(254, 240, 138, 0.9), 0 0 24px rgba(245, 158, 11, 0.65)',
                      }}
                    />
                  </div>
                ))}
              </div>
              {/* Cake tiers */}
              <div className="w-24 sm:w-28 h-5 bg-[#fff8f2] rounded-t-lg border-b-2 border-rose-200 relative overflow-hidden shadow-md">
                <div className="absolute inset-x-0 top-0 h-2 bg-rose-400 rounded-b-sm" />
              </div>
              <div className="w-32 sm:w-36 h-7 bg-[#fff1f2] rounded-t-sm rounded-b-md border-b-2 border-amber-300 relative overflow-hidden shadow-lg">
                <div className="absolute inset-x-0 top-0 h-2.5 bg-[#f43f5e]" />
                <div className="flex justify-around pt-3.5 px-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>
              </div>
              <div className="w-36 sm:w-40 h-2 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 rounded-full shadow-md" />
            </div>
          </button>
        </div>
      </motion.div>

      {/* Main Title & Recipient Line (clean typographic lockup, zero pills) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        className="max-w-xl mx-auto"
      >
        <p className="font-card-serif text-sm sm:text-base tracking-widest text-amber-200/90 mb-1.5">
          Happy Birthday
        </p>
        <h2
          className="font-card-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#fff8f2] leading-tight"
          style={{
            textWrap: 'balance',
            textShadow: '0 2px 24px rgba(255, 209, 102, 0.3)',
          }}
        >
          {blessing.recipient && blessing.recipient !== "你" ? blessing.recipient + "，" : ""}{blessing.age ? blessing.age + " 岁" : ""}生日快乐！
        </h2>
        <p className="text-sm sm:text-base text-indigo-100/80 mt-3 leading-relaxed max-w-md mx-auto">
          下滑拆开封蜡信笺、揭开惊喜卡片与生日礼盒
        </p>
      </motion.div>
    </section>
  );
};
