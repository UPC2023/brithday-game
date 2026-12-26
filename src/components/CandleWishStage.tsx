import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Wind, Flame, Snowflake, Sparkles } from 'lucide-react';
import { MicBlowDetector } from '../utils/micBlowDetector';
import { sound } from '../utils/audio';
import { CakeDesign, CakeFlavor, CakeGlowTheme, CakeTopping } from '../types/game';

interface CandleWishStageProps {
  onExtinguish: () => void;
  candleLit: boolean;
  isExtinguishing: boolean;
  onBlowIntensityChange: (level: number) => void;
  cakeDesign: CakeDesign;
  onUpdateCakeDesign: (next: CakeDesign) => void;
}

const FLAVORS: Array<{ id: CakeFlavor; label: string; swatch: string }> = [
  { id: 'chocolate', label: '浓郁巧克力', swatch: '#5d4037' },
  { id: 'vanilla', label: '奶油香草', swatch: '#f5d7a3' },
  { id: 'berry', label: '莓果粉', swatch: '#ec4899' },
];

const TOPPINGS: Array<{ id: CakeTopping; label: string }> = [
  { id: 'cream', label: '奶油珠' },
  { id: 'fruit', label: '红莓果' },
  { id: 'gold', label: '金箔星' },
  { id: 'choco', label: '巧克力' },
  { id: 'cane', label: '拐杖糖' },
];

export const CandleWishStage: React.FC<CandleWishStageProps> = ({
  onExtinguish,
  candleLit,
  isExtinguishing,
  onBlowIntensityChange,
  cakeDesign,
  onUpdateCakeDesign,
}) => {
  const [micActive, setMicActive] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState<number>(0);
  const detectorRef = useRef<MicBlowDetector | null>(null);

  const startMic = async () => {
    detectorRef.current?.stop();
    const detector = new MicBlowDetector({
      onLevelChange: (lvl) => {
        setMicLevel(lvl);
        onBlowIntensityChange(lvl);
      },
      onBlowTrigger: () => {
        handleTriggerExtinguish();
      },
      onError: (err) => {
        setMicError(err);
        setMicActive(false);
      },
    });
    detectorRef.current = detector;

    const success = await detector.start();
    if (success) {
      setMicActive(true);
      setMicError(null);
    }
  };

  useEffect(() => {
    if (isExtinguishing) detectorRef.current?.stop();
    return () => {
      detectorRef.current?.stop();
      onBlowIntensityChange(0);
    };
  }, [isExtinguishing]);

  const handleTriggerExtinguish = () => {
    if (isExtinguishing || !candleLit) return;
    sound.playBlow();
    detectorRef.current?.stop();
    setMicActive(false);
    onExtinguish();
  };

  const manualBlowPress = () => {
    if (isExtinguishing || !candleLit) return;
    onBlowIntensityChange(0.92);
    handleTriggerExtinguish();
  };

  const setFlavor = (flavor: CakeFlavor) => {
    sound.playPop();
    onUpdateCakeDesign({ ...cakeDesign, flavor });
  };

  const setGlowTheme = (glowTheme: CakeGlowTheme) => {
    sound.playSparkle();
    onUpdateCakeDesign({ ...cakeDesign, glowTheme });
  };

  const setCandleCount = (candleCount: 1 | 3 | 5) => {
    sound.playPop();
    onUpdateCakeDesign({ ...cakeDesign, candleCount });
  };

  const toggleTopping = (id: CakeTopping) => {
    sound.playPop();
    const exists = cakeDesign.toppings.includes(id);
    const next = exists
      ? cakeDesign.toppings.filter((t) => t !== id)
      : [...cakeDesign.toppings, id];
    onUpdateCakeDesign({ ...cakeDesign, toppings: next });
  };

  const isStarlight = cakeDesign.glowTheme === 'starlight';

  return (
    <div className="w-full max-w-2xl mx-auto px-2 sm:px-4 mt-2.5 sm:mt-3">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-stone-900/92 text-stone-100 p-4 sm:p-5 rounded-3xl border border-amber-400/25 shadow-2xl backdrop-blur-md"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm sm:text-base">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>许愿时刻</span>
          </div>
          <span className="text-xs text-stone-400">
            先挑口味与配料，再吹灭蜡烛
          </span>
        </div>

        {/* Cake Customization Controls (patrick-paul/happybirthday + Besokus/BirthdayCake inspired) */}
        <AnimatePresence mode="wait">
          {candleLit && !isExtinguishing ? (
            <motion.div
              key="cake-controls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2.5 mb-3.5"
            >
              {/* Row 1: Flavor + Lighting + Candle Count */}
              <div className="grid grid-cols-2 @lg:grid-cols-3 gap-2">
                {/* Flavor */}
                <div className="col-span-2 @lg:col-span-1 bg-stone-800/80 rounded-2xl p-2 border border-stone-700/80">
                  <div className="text-[11px] text-stone-400 mb-1.5 px-1">蛋糕口味</div>
                  <div className="grid grid-cols-3 gap-1">
                    {FLAVORS.map((f) => {
                      const active = cakeDesign.flavor === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFlavor(f.id)}
                          className={`min-h-[40px] px-1 py-1 rounded-xl text-[11px] font-medium flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                            active
                              ? 'bg-stone-100 text-stone-900 shadow-xs'
                              : 'bg-stone-900/50 text-stone-300 hover:bg-stone-700/70'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: f.swatch }}
                          />
                          <span className="leading-none whitespace-nowrap">{f.label.replace('浓郁', '').replace('奶油', '')}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Glow Theme (Warm Gold vs Ice-Blue Starlight from Besokus) */}
                <div className="bg-stone-800/80 rounded-2xl p-2 border border-stone-700/80">
                  <div className="text-[11px] text-stone-400 mb-1.5 px-1">烛光氛围</div>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => setGlowTheme('warm')}
                      className={`min-h-[40px] px-2 py-1.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                        !isStarlight
                          ? 'bg-amber-400 text-stone-900 shadow-xs'
                          : 'bg-stone-900/50 text-stone-300 hover:bg-stone-700/70'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 shrink-0" />
                      <span>暖金</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGlowTheme('starlight')}
                      className={`min-h-[40px] px-2 py-1.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                        isStarlight
                          ? 'bg-sky-300 text-slate-950 shadow-xs'
                          : 'bg-stone-900/50 text-stone-300 hover:bg-stone-700/70'
                      }`}
                    >
                      <Snowflake className="w-3.5 h-3.5 shrink-0" />
                      <span>星蓝</span>
                    </button>
                  </div>
                </div>

                {/* Candle Count */}
                <div className="bg-stone-800/80 rounded-2xl p-2 border border-stone-700/80">
                  <div className="text-[11px] text-stone-400 mb-1.5 px-1">蜡烛数量</div>
                  <div className="grid grid-cols-3 gap-1">
                    {([1, 3, 5] as const).map((cnt) => {
                      const active = cakeDesign.candleCount === cnt;
                      return (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setCandleCount(cnt)}
                          className={`min-h-[40px] rounded-xl text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                            active
                              ? 'bg-stone-100 text-stone-900 shadow-xs'
                              : 'bg-stone-900/50 text-stone-300 hover:bg-stone-700/70'
                          }`}
                        >
                          {cnt} 根
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Row 2: Decorative Toppings (Besokus CREAM, FRUIT, GOLD, CHOCO, CANE) */}
              <div className="bg-stone-800/80 rounded-2xl p-2 border border-stone-700/80">
                <div className="text-[11px] text-stone-400 mb-1.5 px-1">蛋糕装饰配料（可多选）</div>
                <div className="grid grid-cols-3 @lg:grid-cols-5 gap-1.5">
                  {TOPPINGS.map((tp) => {
                    const active = cakeDesign.toppings.includes(tp.id);
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => toggleTopping(tp.id)}
                        className={`min-h-[40px] px-2 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? isStarlight
                              ? 'bg-sky-300/90 text-slate-950 font-semibold'
                              : 'bg-amber-300/95 text-stone-900 font-semibold'
                            : 'bg-stone-900/55 text-stone-300 hover:bg-stone-700/80'
                        }`}
                      >
                        {tp.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            /* Wish Sent Flourish (patrick-paul/happybirthday .blown-message inspired) */
            <motion.div
              key="wish-sent"
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="py-6 text-center"
            >
              <p className="font-card-serif text-xl sm:text-2xl font-bold text-amber-200">
                愿望已随星光升起
              </p>
              <p className="text-xs sm:text-sm text-stone-300 mt-1.5">
                正在为你展开专属生日贺卡...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Blow Sensor & Primary Blow Button */}
        {candleLit && !isExtinguishing && (
          <div className="flex flex-col @lg:flex-row items-stretch @lg:items-center gap-2.5">
            <div className="flex-1 bg-stone-800/80 rounded-2xl p-2.5 px-3 border border-stone-700/80">
              <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  {micActive ? (
                    <>
                      <Mic className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300 font-medium truncate">对着麦克风吹气即可</span>
                    </>
                  ) : (
                    <>
                      <MicOff className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="text-stone-400 truncate">吹气感应（可选）</span>
                    </>
                  )}
                </div>
                {!micActive ? (
                  <button
                    type="button"
                    onClick={startMic}
                    className="min-h-[36px] px-2.5 py-1 rounded-lg bg-stone-700 hover:bg-stone-600 text-amber-300 text-xs font-medium shrink-0 cursor-pointer"
                  >
                    开启麦克风
                  </button>
                ) : (
                  <span className="font-mono tabular-nums text-amber-300 shrink-0">
                    {Math.round(micLevel * 100)}%
                  </span>
                )}
              </div>
              <div className="w-full bg-stone-700 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-75 rounded-full ${
                    isStarlight ? 'bg-sky-400' : micLevel > 0.4 ? 'bg-rose-400' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(5, micLevel * 100))}%` }}
                />
              </div>
              {micError && (
                <p className="text-[11px] text-amber-200/80 mt-1.5">
                  可直接点击按钮或轻点蜡烛吹灭
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={manualBlowPress}
              className="min-h-[48px] px-6 py-3 rounded-2xl text-stone-950 font-extrabold text-sm shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
              style={{
                background: isStarlight
                  ? 'linear-gradient(135deg, #bae6fd, #38bdf8)'
                  : 'linear-gradient(135deg, #fde68a, #fb923c)',
              }}
            >
              <Wind className="w-4 h-4" />
              <span>吹灭蜡烛</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
