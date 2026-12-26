import React, { useEffect, useRef, useState } from 'react';
import { StepId, GameStage, CakeDesign } from './types/game';
import { RoomCanvas } from './components/RoomCanvas';
import { DecorateGuide, DECOR_ITEMS } from './components/DecorateGuide';
import { CandleWishStage } from './components/CandleWishStage';
import { CelebrationModal } from './components/CelebrationModal';
import { TopBar } from './components/TopBar';
import { BgmModal } from './components/BgmModal';
import { sound, BgmScene } from './utils/audio';

const DEFAULT_CAKE_DESIGN: CakeDesign = {
  flavor: 'chocolate',
  glowTheme: 'warm',
  candleCount: 5,
  toppings: ['cream', 'fruit', 'gold'],
};

export default function App() {
  const [recipient, setRecipient] = useState('');
  const [stage, setStage] = useState<GameStage>('DECORATING');
  const [activeItems, setActiveItems] = useState<Set<StepId>>(new Set());
  const [cakeDesign, setCakeDesign] = useState<CakeDesign>(DEFAULT_CAKE_DESIGN);
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [isExtinguishing, setIsExtinguishing] = useState<boolean>(false);
  const [blowIntensity, setBlowIntensity] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isBgmModalOpen, setIsBgmModalOpen] = useState<boolean>(false);
  const [bgmInitialScene, setBgmInitialScene] = useState<BgmScene>('game');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const candleLit = litCandles.some(Boolean);

  // Sync litCandles array length whenever user changes candleCount before blowing out
  const handleUpdateCakeDesign = (next: CakeDesign) => {
    setCakeDesign(next);
    if (!isExtinguishing && next.candleCount !== litCandles.length) {
      setLitCandles(Array(next.candleCount).fill(true));
    }
  };

  // Current item to guide user to click
  const nextItemToPlace = DECOR_ITEMS.find((it) => !activeItems.has(it.id))?.id || null;

  // Handle decorating an item
  const handlePlaceItem = (itemId: StepId) => {
    if (activeItems.has(itemId)) return;

    // Start gentle game BGM upon first user decoration action
    sound.ensureGameMusicPlaying();
    sound.playPop();

    const updated = new Set(activeItems);
    updated.add(itemId);
    setActiveItems(updated);

    if (itemId === 'lights') {
      sound.playSparkle();
    } else if (itemId === 'banner' || itemId === 'main_cake') {
      sound.playChime();
    }

    // Check if all items are decorated
    if (updated.size === DECOR_ITEMS.length) {
      const t = window.setTimeout(() => {
        sound.playLightCandle();
        setLitCandles(Array(cakeDesign.candleCount).fill(true));
        setIsExtinguishing(false);
        setStage('WISHING');
      }, 700);
      timersRef.current.push(t);
    }
  };

  // One-click decorate all
  const handleAutoDecorateAll = () => {
    if (!nextItemToPlace) return;
    sound.ensureGameMusicPlaying();
    sound.playSparkle();
    const all = new Set(DECOR_ITEMS.map((d) => d.id));
    setActiveItems(all);
    const t = window.setTimeout(() => {
      sound.playLightCandle();
      setLitCandles(Array(cakeDesign.candleCount).fill(true));
      setIsExtinguishing(false);
      setStage('WISHING');
    }, 600);
    timersRef.current.push(t);
  };

  // Sequential candle-by-candle blowout (patrick-paul/happybirthday inspired)
  const handleExtinguish = () => {
    if (isExtinguishing || !candleLit) return;
    setIsExtinguishing(true);
    clearTimers();

    const total = cakeDesign.candleCount;
    for (let i = 0; i < total; i++) {
      const t = window.setTimeout(() => {
        setLitCandles((prev) => prev.map((val, idx) => (idx === i ? false : val)));
      }, i * 180);
      timersRef.current.push(t);
    }

    const doneTimer = window.setTimeout(() => {
      setBlowIntensity(0);
      setStage('CELEBRATING');
    }, total * 180 + 1100);
    timersRef.current.push(doneTimer);
  };

  // Direct tap on candles during WISHING stage
  const handleCandleTap = () => {
    if (stage !== 'WISHING' || !candleLit || isExtinguishing) return;
    setBlowIntensity(0.92);
    sound.playBlow();
    handleExtinguish();
  };

  // Restart / Reset
  const handleRestart = () => {
    clearTimers();
    sound.setScene('game');
    setActiveItems(new Set());
    setCakeDesign(DEFAULT_CAKE_DESIGN);
    setLitCandles(Array(DEFAULT_CAKE_DESIGN.candleCount).fill(true));
    setIsExtinguishing(false);
    setBlowIntensity(0);
    setStage('DECORATING');
  };

  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const handleOpenBgm = (scene: BgmScene) => {
    setBgmInitialScene(scene);
    setIsBgmModalOpen(true);
  };

  return (
    <div className="birthday min-h-[100dvh] flex flex-col justify-between overflow-x-hidden pb-[env(safe-area-inset-bottom)] selection:bg-amber-200">
      {/* Top Header */}
      <TopBar
        stage={stage}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onRestart={handleRestart}
        onOpenBgm={() => handleOpenBgm('game')}
      />

      {/* Main Interactive Stage */}
      <main className="party-layout">
        {/* Interactive Room Canvas */}
        <div className="min-w-0 w-full">
          <RoomCanvas
            stage={stage}
            activeItems={activeItems}
            highlightItem={stage === 'DECORATING' ? nextItemToPlace : null}
            onHotspotClick={handlePlaceItem}
            candleLit={candleLit}
            litCandles={litCandles}
            cakeDesign={cakeDesign}
            blowIntensity={blowIntensity}
            onCandleTap={handleCandleTap}
          />
        </div>

        {/* Dynamic Controls based on stage */}
        <div className="party-controls">
          {stage === 'DECORATING' && (
            <>
              <label className="recipient">
                送给
                <input maxLength={16} value={recipient} placeholder="寿星的名字（选填）"
                  onChange={event => setRecipient(event.target.value)} />
              </label>
              <DecorateGuide
                activeItems={activeItems}
                onSelectItem={handlePlaceItem}
                onAutoDecorateAll={handleAutoDecorateAll}
              />
            </>
          )}

          {stage === 'WISHING' && (
            <CandleWishStage
              onExtinguish={handleExtinguish}
              candleLit={candleLit}
              isExtinguishing={isExtinguishing}
              onBlowIntensityChange={setBlowIntensity}
              cakeDesign={cakeDesign}
              onUpdateCakeDesign={handleUpdateCakeDesign}
            />
          )}
        </div>
      </main>

      {/* Grand Celebration Modal */}
      {stage === 'CELEBRATING' && (
        <CelebrationModal
          recipient={recipient.trim() || "你"}
          onRestart={handleRestart}
          onOpenBgm={() => handleOpenBgm('card')}
        />
      )}

      {/* Background Music Selector Modal */}
      <BgmModal
        isOpen={isBgmModalOpen}
        initialScene={bgmInitialScene}
        onClose={() => setIsBgmModalOpen(false)}
      />

      {/* Quiet Footer */}
      <footer className="text-center py-2 text-[11px] text-stone-400 select-none">
        暖心呈现 · 愿每一个生日都充满欢喜与温暖
      </footer>
    </div>
  );
}
