import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit3, Check, ChevronDown, Mail } from 'lucide-react';
import { BlessingContent } from '../../types/game';
import { sound } from '../../utils/audio';

interface SurpriseEnvelopeProps {
  blessing: BlessingContent;
  isEditing: boolean;
  onToggleEdit: (next: boolean) => void;
  onUpdateBlessing: (next: BlessingContent) => void;
}

export const SurpriseEnvelope: React.FC<SurpriseEnvelopeProps> = ({
  blessing,
  isEditing,
  onToggleEdit,
  onUpdateBlessing,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenToggle = () => {
    if (isEditing) return;
    sound.playPop();
    setIsOpen((prev) => !prev);
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 py-8 sm:py-10">
      <div className="text-center mb-6">
        <p className="text-xs text-amber-200/80 tracking-wide mb-1">第一份惊喜</p>
        <h3 className="font-card-serif text-2xl sm:text-3xl font-bold text-[#fff8f2]">
          一封写给{blessing.recipient}的信
        </h3>
      </div>

      {/* Closed Interactive Wax-Seal Envelope (birthday-surprise inspired) */}
      <AnimatePresence mode="wait">
        {!isOpen && !isEditing ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            <button
              type="button"
              onClick={handleOpenToggle}
              aria-label="轻点封蜡拆开生日信笺"
              className="group relative w-full max-w-[340px] aspect-[34/22] cursor-pointer perspective-1200 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70 rounded-xl transition-transform duration-300 hover:-translate-y-1.5 active:scale-[0.98]"
            >
              {/* Envelope body */}
              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-amber-300/25 bg-[#6b0d1b]">
                {/* Inner cream stationery peeking out */}
                <div className="absolute inset-x-4 top-3 bottom-6 rounded-t-md bg-[#fff8f2] border border-amber-200/70" />

                {/* Left & Right & Bottom folded envelope flaps */}
                <svg viewBox="0 0 340 220" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  {/* Left fold */}
                  <polygon points="0,0 175,116 0,220" fill="#9f1239" />
                  {/* Right fold */}
                  <polygon points="340,0 165,116 340,220" fill="#881337" />
                  {/* Bottom fold */}
                  <polygon points="0,220 170,104 340,220" fill="#be123c" />
                  <polyline points="0,220 170,104 340,220" fill="none" stroke="rgba(255,209,102,0.28)" strokeWidth="1.2" />
                </svg>

                {/* Top triangular flap */}
                <svg
                  viewBox="0 0 340 220"
                  className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-500 origin-top group-hover:-rotate-x-12"
                  aria-hidden="true"
                >
                  <polygon points="0,0 340,0 170,128" fill="#7f1d1d" />
                  <polyline points="0,0 170,128 340,0" fill="none" stroke="rgba(255,209,102,0.35)" strokeWidth="1.5" />
                </svg>

                {/* Embossed Golden Wax Seal */}
                <div
                  className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'radial-gradient(circle at 35% 30%, #ffe69a 0%, #eab308 55%, #b45309 100%)',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.45), inset 0 0 0 2px rgba(255,255,255,0.35)',
                  }}
                >
                  <span className="text-[#4c0519] text-xl font-bold select-none" aria-hidden="true">
                    ♥
                  </span>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpenToggle}
              className="mt-5 min-h-[44px] px-5 py-2.5 rounded-full bg-amber-300/95 hover:bg-amber-200 text-[#2d0c18] font-bold text-sm shadow-lg active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>轻点封蜡，拆开信笺</span>
            </button>
          </motion.div>
        ) : (
          /* Opened Lined Stationery Letter (with inline edit form preserving all old text!) */
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', damping: 20, stiffness: 130 }}
            className="lined-stationery relative w-full rounded-2xl p-5 sm:p-8 shadow-2xl border border-amber-400/50 text-[#3b151e]"
          >
            {/* Letter Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-amber-800/15">
              <div className="min-w-0">
                <p className="text-xs text-rose-800/80 font-medium">
                  致 {blessing.recipient}
                </p>
                <h4 className="font-card-serif text-xl sm:text-2xl font-bold text-[#7a1626] mt-0.5">
                  {blessing.letterTitle || '给你的一封生日信'}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleEdit(!isEditing)}
                  className="min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-rose-900/10 hover:bg-rose-900/18 text-[#6b1121] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isEditing ? <Check className="w-4 h-4 text-emerald-700" /> : <Edit3 className="w-4 h-4" />}
                  <span>{isEditing ? '完成编辑' : '修改祝福'}</span>
                </button>
                {!isEditing && (
                  <button
                    type="button"
                    onClick={handleOpenToggle}
                    className="min-h-[44px] sm:min-h-[38px] px-3 py-2 rounded-xl text-rose-900/70 hover:text-rose-950 hover:bg-amber-900/10 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
                    title="收起信封"
                  >
                    <span>收起</span>
                    <ChevronDown className="w-3.5 h-3.5 rotate-180" />
                  </button>
                )}
              </div>
            </div>

            {isEditing ? (
              <div className="space-y-3.5 text-left font-sans">
                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    称呼与年龄（年龄选填）
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={blessing.recipient}
                      onChange={(e) => onUpdateBlessing({ ...blessing, recipient: e.target.value })}
                      className="flex-1 min-w-0 px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                      placeholder="称呼"
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1} max={150}
                      value={blessing.age || ''}
                      onChange={(e) =>
                        onUpdateBlessing({ ...blessing, age: Math.max(0, Math.min(150, Math.trunc(Number(e.target.value)))) })
                      }
                      className="w-24 px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50 tabular-nums"
                      placeholder="年龄"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    信笺标题
                  </label>
                  <input
                    type="text"
                    value={blessing.letterTitle || ''}
                    onChange={(e) => onUpdateBlessing({ ...blessing, letterTitle: e.target.value })}
                    className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    placeholder="给你的一封生日信"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    主要祝福语
                  </label>
                  <textarea
                    rows={2}
                    value={blessing.mainBlessing}
                    onChange={(e) => onUpdateBlessing({ ...blessing, mainBlessing: e.target.value })}
                    className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    温情寄语
                  </label>
                  <textarea
                    rows={3}
                    value={blessing.subBlessing}
                    onChange={(e) => onUpdateBlessing({ ...blessing, subBlessing: e.target.value })}
                    className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    惊喜礼盒寄语
                  </label>
                  <input
                    type="text"
                    value={blessing.giftMessage || ''}
                    onChange={(e) => onUpdateBlessing({ ...blessing, giftMessage: e.target.value })}
                    className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6b1121] block mb-1">
                    落款
                  </label>
                  <input
                    type="text"
                    value={blessing.sender}
                    onChange={(e) => onUpdateBlessing({ ...blessing, sender: e.target.value })}
                    className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-amber-800/25 bg-white/90 text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onToggleEdit(false)}
                  className="w-full min-h-[46px] py-2.5 bg-[#8b1530] hover:bg-[#701025] text-[#fff8f2] font-bold text-sm rounded-xl shadow cursor-pointer active:scale-[0.98] transition-all"
                >
                  保存贺卡内容
                </button>
              </div>
            ) : (
              <div className="space-y-4 font-card-serif text-left">
                <p className="text-base sm:text-lg font-semibold text-[#7a1626] leading-relaxed">
                  “{blessing.mainBlessing}”
                </p>
                <p className="text-sm sm:text-base text-[#441d26] leading-[1.9]">
                  {blessing.subBlessing}
                </p>
                <div className="pt-4 text-right text-sm sm:text-base font-bold text-[#8b1530]">
                  — {blessing.sender} 敬上
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
