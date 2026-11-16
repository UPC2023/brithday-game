import React from 'react';
import { motion } from 'motion/react';
import { StepId, DecorItem } from '../types/game';
import { Check, Sparkles, Wand2 } from 'lucide-react';

export const DECOR_ITEMS: DecorItem[] = [
  {
    id: 'lights',
    name: '墙上彩灯',
    icon: '✨',
    hintText: '挂上一串串温暖梦幻的小彩灯',
    roomHotspot: { top: '15%', left: '50%', label: '墙上彩灯' },
  },
  {
    id: 'banner',
    name: '生日彩带',
    icon: '🎊',
    hintText: '拉起色彩斑斓的“HAPPY BIRTHDAY”横幅',
    roomHotspot: { top: '23%', left: '50%', label: 'HAPPY BIRTHDAY' },
  },
  {
    id: 'balloons',
    name: '彩色气球',
    icon: '🎈',
    hintText: '在桌边系上一大束漂浮的彩色气球',
    roomHotspot: { top: '35%', left: '15%', label: '彩色气球' },
  },
  {
    id: 'flowers',
    name: '桌上花束',
    icon: '💐',
    hintText: '在桌上摆上一瓶盛开的鲜花与玫瑰',
    roomHotspot: { top: '56%', left: '26%', label: '桌上花束' },
  },
  {
    id: 'mini_cake',
    name: '小蛋糕',
    icon: '🧁',
    hintText: '在桌旁放上一块精致的草莓小甜点',
    roomHotspot: { top: '60%', left: '72%', label: '小蛋糕' },
  },
  {
    id: 'main_cake',
    name: '大蛋糕',
    icon: '🎂',
    hintText: '摆上重头戏：精致美味的生日大蛋糕！',
    roomHotspot: { top: '55%', left: '50%', label: '大蛋糕' },
  },
];

interface DecorateGuideProps {
  activeItems: Set<StepId>;
  onSelectItem: (id: StepId) => void;
  onAutoDecorateAll: () => void;
}

export const DecorateGuide: React.FC<DecorateGuideProps> = ({
  activeItems,
  onSelectItem,
  onAutoDecorateAll,
}) => {
  const currentStep = DECOR_ITEMS.find((it) => !activeItems.has(it.id));
  const progressPercent = Math.round((activeItems.size / DECOR_ITEMS.length) * 100);

  return (
    <div className="w-full max-w-2xl mx-auto mt-2.5 sm:mt-3 px-2 sm:px-4">
      {/* Step guidance banner */}
      <div className="bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-sm border border-stone-200/80 mb-2.5 sm:mb-3 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
            {currentStep ? currentStep.icon : '🎉'}
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-stone-800 flex items-center gap-1.5 flex-wrap">
              <span className="truncate">
                {currentStep ? `第 ${activeItems.size + 1} 步：${currentStep.name}` : '装点全部完成！'}
              </span>
              <span className="text-[11px] px-1.5 py-0.5 bg-amber-50 text-amber-700 font-medium rounded-md tabular-nums shrink-0">
                {activeItems.size} / {DECOR_ITEMS.length}
              </span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5 line-clamp-1 sm:line-clamp-none">
              {currentStep ? currentStep.hintText : '准备进入暗灯吹蜡烛许愿环节啦！'}
            </p>
          </div>
        </div>

        {/* Action button */}
        {activeItems.size < DECOR_ITEMS.length && (
          <button
            type="button"
            onClick={onAutoDecorateAll}
            className="px-3 py-2 min-h-[44px] text-xs font-semibold text-stone-700 hover:text-stone-900 bg-stone-100 hover:bg-stone-200/80 active:scale-95 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
            title="一键摆好全部装饰"
          >
            <Wand2 className="w-3.5 h-3.5 shrink-0" />
            <span>一键布置</span>
          </button>
        )}
      </div>

      {/* Progress Track */}
      <div className="w-full bg-stone-200/70 h-1.5 rounded-full overflow-hidden mb-2.5 sm:mb-3">
        <motion.div
          className="bg-gradient-to-r from-amber-400 to-rose-400 h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Item Dock Buttons: 3x2 grid on mobile so labels never truncate, 6-col on sm+ */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {DECOR_ITEMS.map((item) => {
          const isDone = activeItems.has(item.id);
          const isCurrent = currentStep?.id === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item.id)}
              className={`relative flex flex-col items-center justify-center min-h-[60px] py-2 px-1.5 rounded-xl transition-all cursor-pointer active:scale-95 ${
                isDone
                  ? 'bg-amber-50 border border-amber-200 text-stone-800'
                  : isCurrent
                  ? 'bg-white ring-2 ring-amber-400 border border-transparent shadow-md sm:scale-105'
                  : 'bg-white/70 hover:bg-white/95 border border-stone-200/60 text-stone-500'
              }`}
            >
              {isDone && (
                <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
              )}
              {isCurrent && !isDone && (
                <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                </span>
              )}
              <span className="text-xl sm:text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium leading-tight whitespace-nowrap">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
