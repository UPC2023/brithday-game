import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, RotateCcw, PartyPopper, Check } from 'lucide-react';
import { BlessingContent } from '../../types/game';
import { sound } from '../../utils/audio';

interface SurpriseGiftBoxProps {
  blessing: BlessingContent;
  onCelebrate: () => void;
  onRestart: () => void;
}

export const SurpriseGiftBox: React.FC<SurpriseGiftBoxProps> = ({
  blessing,
  onCelebrate,
  onRestart,
}) => {
  const [giftOpened, setGiftOpened] = useState(false);
  const [wishGranted, setWishGranted] = useState(false);

  const handleOpenGift = () => {
    sound.playCheer();
    onCelebrate();
    setGiftOpened((prev) => !prev);
  };

  const handleMakeWish = () => {
    onCelebrate();
    setWishGranted(true);
    setTimeout(() => setWishGranted(false), 4000);
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 pt-8 pb-16 sm:pt-10 sm:pb-20 text-center">
      <div className="mb-6">
        <p className="text-xs text-amber-200/80 tracking-wide mb-1">最后一份惊喜</p>
        <h3 className="font-card-serif text-2xl sm:text-3xl font-bold text-[#fff8f2]">
          点击拆开生日礼盒
        </h3>
      </div>

      {/* Interactive Burgundy & Gold Ribbon Gift Box (birthday-surprise inspired) */}
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={handleOpenGift}
          aria-label={giftOpened ? '合上生日礼盒' : '打开生日礼盒'}
          className={`relative w-44 h-40 flex items-end justify-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70 rounded-2xl ${
            giftOpened ? '' : 'card-gift-idle'
          }`}
        >
          {/* Floating Glow behind box when opened */}
          <div
            className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none ${
              giftOpened ? 'opacity-70 bg-amber-300/35' : 'opacity-20 bg-rose-400/20'
            }`}
          />

          {/* Gift Box Base */}
          <div className="relative w-36 h-24 rounded-b-lg bg-[#9f1239] shadow-2xl border border-amber-200/25 overflow-hidden">
            {/* Vertical gold ribbon */}
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6"
              style={{
                background: 'linear-gradient(to right, #d99b18, #ffd166, #d99b18)',
              }}
            />
            {/* Horizontal gold ribbon */}
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5"
              style={{
                background: 'linear-gradient(to bottom, #d99b18, #ffd166, #d99b18)',
              }}
            />
          </div>

          {/* Gift Box Lid (pops up & tilts on open!) */}
          <motion.div
            animate={
              giftOpened
                ? { y: -42, x: 20, rotate: 22, opacity: 0.95 }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{ type: 'spring', damping: 14, stiffness: 160 }}
            className="absolute bottom-[88px] left-1/2 -translate-x-1/2 w-40 h-9 rounded-md bg-[#be123c] shadow-lg border border-amber-200/30 flex items-center justify-center"
          >
            {/* Gold Bow */}
            <div className="absolute -top-5 flex items-center justify-center">
              <span className="w-6 h-5 rounded-full border-[4px] border-[#ffd166] -mr-1.5 rotate-[-18deg]" />
              <span className="w-6 h-5 rounded-full border-[4px] border-[#ffd166] -ml-1.5 rotate-[18deg]" />
            </div>
            {/* Lid ribbon stripe */}
            <div
              className="w-6 h-full"
              style={{
                background: 'linear-gradient(to right, #d99b18, #ffd166, #d99b18)',
              }}
            />
          </motion.div>
        </button>

        {/* Revealed Bonus Blessing Coupon */}
        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: 'spring', damping: 18, stiffness: 130 }}
              className="mt-6 w-full max-w-md rounded-2xl bg-[#fff8f2] text-[#3b151e] p-5 sm:p-6 shadow-2xl border border-amber-300/70"
            >
              <div className="flex items-center justify-center gap-2 text-[#9f1239] font-semibold text-xs mb-2">
                <Gift className="w-4 h-4" />
                <span>{blessing.giftTitle || '专属生日心意券'}</span>
              </div>
              <p className="font-card-serif text-base sm:text-lg font-bold text-[#6b0d1b] leading-relaxed">
                {blessing.giftMessage || '今日特权：想吃什么您说了算，家人全天陪伴左右，愿您岁岁健康喜乐！'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Finale Action Controls (clean, >=48px touch targets) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleMakeWish}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full font-bold text-sm text-[#2d0c18] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            style={{
              background: wishGranted
                ? 'linear-gradient(135deg, #fde68a, #fbbf24)'
                : 'linear-gradient(135deg, #ffd166, #f59e0b)',
            }}
          >
            {wishGranted ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>愿望已实现，祝您如愿</span>
              </>
            ) : (
              <>
                <PartyPopper className="w-4 h-4" />
                <span>许下心愿 · 放礼炮</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/18 border border-amber-200/30 text-[#fff8f2] font-semibold text-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>再布置一次</span>
          </button>
        </div>

        <p className="mt-6 text-xs text-indigo-200/65">
          用心准备 · 献给最爱的{blessing.recipient}
        </p>
      </div>
    </section>
  );
};
