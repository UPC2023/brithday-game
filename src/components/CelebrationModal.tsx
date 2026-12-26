import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX, Edit3, Check, RotateCcw } from 'lucide-react';
import { sound } from '../utils/audio';
import { BlessingContent, MemoryPhoto, ReasonItem } from '../types/game';
import { CardSceneryBackdrop, CardTopDecorations } from './card/CardSceneryDecor';
import { MedallionHero } from './card/MedallionHero';
import { SurpriseEnvelope } from './card/SurpriseEnvelope';
import { ReasonsGrid, MemoryGallery } from './card/ReasonsAndMemories';
import { SurpriseGiftBox } from './card/SurpriseGiftBox';

interface CelebrationModalProps {
  recipient: string;
  onRestart: () => void;
  onOpenBgm: () => void;
}

interface FloatingHeart {
  id: number;
  left: string;
  size: number;
  delay: number;
}

const DEFAULT_REASONS: ReasonItem[] = [
  { id: 'joy', title: '多一点快乐', description: '愿你常遇到让你笑出声的小事，也有人愿意听你讲完。' },
  { id: 'luck', title: '多一点好运', description: '愿等了很久的消息，恰好在一个平常的午后带来惊喜。' },
  { id: 'rest', title: '多一点自在', description: '愿你有几个不用设闹钟的早晨，慢慢吃一顿喜欢的早餐。' },
  { id: 'courage', title: '多一点勇气', description: '愿你有勇气迈出惦记很久的第一步，去试试想做的事。' },
  { id: 'travel', title: '多一点新鲜', description: '愿你去看看没见过的风景，也在熟悉的街角发现新去处。' },
  { id: 'peace', title: '多一点安心', description: '愿你每天都能睡个好觉，醒来对新的一天有所期待。' },
];

const INITIAL_MEMORIES: MemoryPhoto[] = [
  { id: 'm1', url: null, caption: '那一次难忘的相聚' },
  { id: 'm2', url: null, caption: '笑得最开心的一刻' },
  { id: 'm3', url: null, caption: '值得纪念的一天' },
  { id: 'm4', url: null, caption: '祝愿岁岁常相伴' },
];

export const CelebrationModal: React.FC<CelebrationModalProps> = ({ recipient, onRestart, onOpenBgm }) => {
  const [blessing, setBlessing] = useState<BlessingContent>({
    recipient,
    age: 0,
    letterTitle: '给你的一封生日信',
    mainBlessing: '生日快乐！愿今天许下的心愿，都在新的一岁里慢慢实现。',
    subBlessing: '把第一块蛋糕留给你。愿往后的日子里，有喜欢的事可以忙，有想见的人可以见，也有足够的时间留给自己。',
    sender: '为你庆生的人',
    giftTitle: '专属生日心意券',
    giftMessage: '今天，给自己放个小假，去做一件期待已久的事吧！',
  });

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [memories, setMemories] = useState<MemoryPhoto[]>(INITIAL_MEMORIES);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(true);
  const [trackName, setTrackName] = useState<string>(sound.getTrackName('card'));
  const [risingHearts, setRisingHearts] = useState<FloatingHeart[]>([]);

  const heartIdRef = useRef(0);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  // Trigger golden/crimson confetti + rising hearts (birthday-surprise inspired)
  const fireCelebration = () => {
    sound.playFirework();

    const compact = window.innerWidth < 900;
    const palette = ['#ffd166', '#f43f5e', '#ffa8dc', '#fff8f2', '#c084fc'];
    confetti({
      disableForReducedMotion: true, particleCount: compact ? 18 : 48,
      angle: 60,
      spread: 62,
      origin: { x: 0.1, y: 0.78 },
      colors: palette,
    });
    confetti({
      disableForReducedMotion: true, particleCount: compact ? 18 : 48,
      angle: 120,
      spread: 62,
      origin: { x: 0.9, y: 0.78 },
      colors: palette,
    });
    confetti({
      disableForReducedMotion: true, particleCount: compact ? 16 : 42,
      spread: 95,
      origin: { x: 0.5, y: 0.36 },
      shapes: ['star', 'circle'],
      colors: ['#ffd166', '#ff6f91', '#fff8f2'],
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const batch: FloatingHeart[] = Array.from({ length: compact ? 4 : 8 }, (_, idx) => {
        heartIdRef.current += 1;
        return {
          id: heartIdRef.current,
          left: `${8 + ((idx * 11.5 + Math.random() * 6) % 84)}%`,
          size: 18 + Math.round(Math.random() * 14),
          delay: idx * 120,
        };
      });
      setRisingHearts((prev) => [...prev, ...batch]);
      setTimeout(() => {
        const ids = new Set(batch.map((h) => h.id));
        setRisingHearts((prev) => prev.filter((h) => !ids.has(h.id)));
      }, 3600);
    }
  };

  useEffect(() => {
    sound.playCheer();
    sound.setScene('card');
    setIsMusicPlaying(sound.isMusicPlaying && !sound.isMuted);
    setTrackName(sound.getTrackName('card'));

    const updateAudioState = () => {
      setTrackName(sound.getTrackName('card'));
      setIsMusicPlaying(sound.isMusicPlaying && !sound.isMuted);
    };
    sound.onStateChange = updateAudioState;

    fireCelebration();
    const t1 = window.innerWidth >= 900 ? window.setTimeout(fireCelebration, 900) : undefined;

    return () => {
      clearTimeout(t1);
      sound.onStateChange = undefined;
      createdUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
      createdUrlsRef.current = [];
    };
  }, []);

  const toggleMusic = () => {
    if (isMusicPlaying) {
      sound.stopBGM();
      setIsMusicPlaying(false);
    } else {
      if (sound.isMuted) {
        sound.isMuted = false;
      }
      sound.resumeBGM();
    }
  };

  const handleToggleEdit = (next?: boolean) => {
    setIsEditing((prev) => {
      const target = typeof next === 'boolean' ? next : !prev;
      if (target) {
        setTimeout(() => {
          envelopeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
      }
      return target;
    });
  };

  const handleUploadHeroPhoto = (url: string) => {
    createdUrlsRef.current.push(url);
    setPhotoUrl(url);
  };

  const handleUploadMemory = (id: string, url: string) => {
    createdUrlsRef.current.push(url);
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, url } : m)));
  };

  const handleUpdateCaption = (id: string, caption: string) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, caption } : m)));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#141852] text-[#fff8f2] overflow-y-auto overflow-x-hidden overscroll-contain">
      {/* Layer 1: Twilight Bedroom Scenery + Radial Vignette + Floating Stardust (Happy-Birthday-Card inspired) */}
      <CardSceneryBackdrop />

      {/* Layer 2: Rising Heart Celebration Burst (birthday-surprise inspired) */}
      <div className="fixed inset-0 pointer-events-none z-[65] overflow-hidden" aria-hidden="true">
        {risingHearts.map((heart) => (
          <span
            key={heart.id}
            className="card-heart-rise fixed -bottom-10 text-rose-400 drop-shadow-md select-none"
            style={{
              left: heart.left,
              fontSize: `${heart.size}px`,
              animationDelay: `${heart.delay}ms`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* Compact Sticky Single-Row Utility Bar (<=15% mobile height cap, >=44px mobile touch targets) */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 py-2 bg-[#0d103a]/75 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={toggleMusic}
              className="flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 text-amber-100 border border-white/15 text-xs font-medium active:scale-95 transition-all cursor-pointer min-w-0"
            >
              {isMusicPlaying ? (
                <Volume2 className="w-4 h-4 text-amber-300 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 text-indigo-200/70 shrink-0" />
              )}
              <span className="max-w-[92px] sm:max-w-[160px] truncate">{trackName}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBgm}
              className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-full bg-amber-300/18 hover:bg-amber-300/28 text-amber-200 border border-amber-200/25 text-xs font-medium active:scale-95 transition-all cursor-pointer shrink-0 whitespace-nowrap"
            >
              换歌
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleEdit()}
              className="flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 text-[#fff8f2] border border-white/15 text-xs font-medium active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              {isEditing ? (
                <Check className="w-4 h-4 text-emerald-300 shrink-0" />
              ) : (
                <Edit3 className="w-4 h-4 text-amber-300 shrink-0" />
              )}
              <span>{isEditing ? '保存修改' : '修改祝福'}</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              aria-label="再布置一次"
              title="再布置一次"
              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-full bg-white/10 hover:bg-white/18 text-indigo-100 border border-white/15 flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Stage */}
      <div className="relative z-20 min-h-[calc(100dvh-60px)] pb-[env(safe-area-inset-bottom)]">
        {/* Top Hanging Bunting Flags & Swaying Side Balloons (Happy-Birthday-Card inspired) */}
        <CardTopDecorations />

        {/* Centerpiece Medallion Portrait + Party Hat + Mini Cake w/ 5 Flickering Candles */}
        <div className="relative z-20 pt-8 sm:pt-10">
          <MedallionHero
            blessing={blessing}
            photoUrl={photoUrl}
            onUploadPhoto={handleUploadHeroPhoto}
            onCandleCheer={fireCelebration}
          />
        </div>

        {/* Surprise 1: Interactive 3D Wax-Seal Envelope & Lined Stationery Letter */}
        <div ref={envelopeRef} id="envelope-section" className="relative z-20">
          <SurpriseEnvelope
            blessing={blessing}
            isEditing={isEditing}
            onToggleEdit={handleToggleEdit}
            onUpdateBlessing={setBlessing}
          />
        </div>

        {/* Surprise 2: 6 Revealable Appreciation Cards */}
        <div className="relative z-20">
          <ReasonsGrid reasons={DEFAULT_REASONS} />
        </div>

        {/* Surprise 3: Keepsake Polaroid Memory Gallery + Lightbox */}
        <div className="relative z-20">
          <MemoryGallery
            memories={memories}
            onUploadMemory={handleUploadMemory}
            onUpdateCaption={handleUpdateCaption}
          />
        </div>

        {/* Surprise 4: Popping-Lid Gift Box + Bonus Coupon + Wish-Granting Finale */}
        <div className="relative z-20">
          <SurpriseGiftBox
            blessing={blessing}
            onCelebrate={fireCelebration}
            onRestart={onRestart}
          />
        </div>
      </div>
    </div>
  );
};
