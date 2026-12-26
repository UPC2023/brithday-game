import React from 'react';
import { Volume2, VolumeX, RotateCcw, Cake, Sparkles, Music } from 'lucide-react';
import { sound } from '../utils/audio';
import { GameStage } from '../types/game';

interface TopBarProps {
  stage: GameStage;
  isMuted: boolean;
  onToggleMute: () => void;
  onRestart: () => void;
  onOpenBgm: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  stage,
  isMuted,
  onToggleMute,
  onRestart,
  onOpenBgm,
}) => {
  return (
    <header className="w-full max-w-[1200px] mx-auto px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 shrink-0">
      {/* Brand title */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white shadow-sm shrink-0">
          <Cake className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h1 className="font-bold text-sm sm:text-base text-stone-900 tracking-tight leading-tight truncate">
            生日布置小游戏
          </h1>
          <p className="text-[11px] text-stone-500 hidden sm:block">
            {stage === 'DECORATING' && '亲手装点温馨生日房间'}
            {stage === 'WISHING' && '许个愿，轻点蜡烛或吹气'}
            {stage === 'CELEBRATING' && '烟花礼炮与温馨祝福'}
          </p>
        </div>
      </div>

      {/* Stage chip (desktop) */}
      <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-600 bg-white/70 px-3 py-1 rounded-full border border-stone-200/60 shadow-xs shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>
          {stage === 'DECORATING' && '布置中'}
          {stage === 'WISHING' && '许愿时刻'}
          {stage === 'CELEBRATING' && '庆祝时刻'}
        </span>
      </div>

      {/* Actions with >=44px mobile touch targets */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenBgm}
          aria-label="指定背景音乐"
          className="flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[36px] rounded-full bg-white hover:bg-stone-100 active:scale-95 border border-stone-200/80 text-stone-700 text-xs font-medium transition-all cursor-pointer shadow-xs whitespace-nowrap"
          title="指定背景音乐"
        >
          <Music className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-rose-500 shrink-0" />
          <span className="hidden min-[360px]:inline sm:hidden">音乐</span>
          <span className="hidden sm:inline">背景音乐</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? '开启音效' : '静音'}
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-full bg-white hover:bg-stone-100 active:scale-95 border border-stone-200/80 text-stone-600 flex items-center justify-center transition-all cursor-pointer shadow-xs"
          title={isMuted ? '开启音效' : '静音'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4 text-amber-600" />}
        </button>

        <button
          type="button"
          onClick={onRestart}
          aria-label="重新开始"
          className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-full bg-white hover:bg-stone-100 active:scale-95 border border-stone-200/80 text-stone-600 flex items-center justify-center transition-all cursor-pointer shadow-xs"
          title="重新开始"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
