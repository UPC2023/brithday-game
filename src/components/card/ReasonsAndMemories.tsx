import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImagePlus, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { MemoryPhoto, ReasonItem } from '../../types/game';
import { sound } from '../../utils/audio';

interface ReasonsGridProps {
  reasons: ReasonItem[];
}

export const ReasonsGrid: React.FC<ReasonsGridProps> = ({ reasons }) => {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const allRevealed = revealed.size === reasons.length;

  const toggleCard = (id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        sound.playPop();
        next.add(id);
      }
      return next;
    });
  };

  const revealAll = () => {
    sound.playChime();
    if (allRevealed) {
      setRevealed(new Set());
    } else {
      setRevealed(new Set(reasons.map((r) => r.id)));
    }
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 text-center sm:text-left">
        <div>
          <p className="text-xs text-amber-200/80 tracking-wide mb-1">第二份惊喜</p>
          <h3 className="font-card-serif text-2xl sm:text-3xl font-bold text-[#fff8f2]">
            为什么您如此特别
          </h3>
        </div>
        <button
          type="button"
          onClick={revealAll}
          className="self-center sm:self-auto min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-amber-200/30 text-amber-100 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          {allRevealed ? '全部合上' : '全部揭开'}
        </button>
      </div>

      {/* 6 Reveal Cards inspired by birthday-surprise reasons-grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reasons.map((item, idx) => {
          const isOpen = revealed.has(item.id);
          const numberLabel = String(idx + 1).padStart(2, '0');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleCard(item.id)}
              className={`group relative overflow-hidden rounded-2xl p-5 text-left min-h-[136px] flex flex-col justify-between transition-all duration-300 cursor-pointer active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                isOpen
                  ? 'bg-[#fff8f2] text-[#3b151e] shadow-xl border border-amber-300/60'
                  : 'bg-[#1c215d]/80 hover:bg-[#232970]/90 text-[#fff8f2] border border-amber-200/20 shadow-md'
              }`}
            >
              {/* Top gold-crimson accent bar (revealed on open or hover) */}
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#be123c] via-[#ffd166] to-[#be123c] transition-transform duration-300 origin-left ${
                  isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />

              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`font-mono tabular-nums text-xs font-semibold ${
                    isOpen ? 'text-[#9f1239]' : 'text-amber-200/80'
                  }`}
                >
                  {numberLabel}
                </span>
                {!isOpen && (
                  <span className="text-[11px] text-indigo-100/70">轻点揭开</span>
                )}
              </div>

              {isOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <h4 className="font-card-serif text-base font-bold text-[#7a1626] mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#4a2630] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-300/90 shrink-0" />
                  <span className="font-card-serif text-base font-semibold text-amber-50">
                    {item.title}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

interface MemoryGalleryProps {
  memories: MemoryPhoto[];
  onUploadMemory: (id: string, url: string) => void;
  onUpdateCaption: (id: string, caption: string) => void;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  memories,
  onUploadMemory,
  onUpdateCaption,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingUploadId, setPendingUploadId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const uploadedPhotos = memories.filter((m) => Boolean(m.url));

  const triggerUpload = (id: string) => {
    setPendingUploadId(id);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pendingUploadId) return;
    const url = URL.createObjectURL(file);
    onUploadMemory(pendingUploadId, url);
    sound.playPop();
    e.target.value = '';
    setPendingUploadId(null);
  };

  const activeLightbox = lightboxIndex !== null ? uploadedPhotos[lightboxIndex] : null;

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-8 sm:py-10">
      <div className="text-center mb-6">
        <p className="text-xs text-amber-200/80 tracking-wide mb-1">第三份惊喜</p>
        <h3 className="font-card-serif text-2xl sm:text-3xl font-bold text-[#fff8f2]">
          珍贵时光相册
        </h3>
        <p className="text-xs sm:text-sm text-indigo-100/75 mt-1.5">
          轻点相框可上传照片，点击已上传照片可放大浏览
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {memories.map((photo) => {
          const uploadedIdx = uploadedPhotos.findIndex((p) => p.id === photo.id);

          return (
            <div
              key={photo.id}
              className="bg-[#fff8f2] rounded-xl p-2.5 pb-3 shadow-xl border border-amber-200/60 flex flex-col"
            >
              <button
                type="button"
                onClick={() => {
                  if (photo.url && uploadedIdx >= 0) {
                    setLightboxIndex(uploadedIdx);
                  } else {
                    triggerUpload(photo.id);
                  }
                }}
                className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#f5e7dc] flex items-center justify-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {photo.url ? (
                  <>
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerUpload(photo.id);
                      }}
                      className="absolute bottom-1.5 right-1.5 px-2 py-1 rounded-md bg-black/60 text-white text-[11px] font-medium hover:bg-black/80 transition-colors"
                    >
                      更换
                    </span>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 text-[#8b4a58] px-2 text-center">
                    <ImagePlus className="w-6 h-6 opacity-70" />
                    <span className="text-xs font-medium">添加照片</span>
                  </div>
                )}
              </button>

              <input
                type="text"
                value={photo.caption}
                onChange={(e) => onUpdateCaption(photo.id, e.target.value)}
                aria-label="照片配文"
                className="mt-2.5 w-full bg-transparent text-center font-card-serif text-base sm:text-xs font-medium text-[#5c1e2a] border-b border-transparent focus:border-amber-600/40 focus:outline-none py-0.5 truncate"
              />
            </div>
          );
        })}
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeLightbox && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="关闭大图"
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative flex items-center justify-center w-full max-w-3xl gap-2">
              {uploadedPhotos.length > 1 && (
                <button
                  type="button"
                  aria-label="上一张"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex - 1 + uploadedPhotos.length) % uploadedPhotos.length);
                  }}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-amber-200 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={activeLightbox.url || ''}
                alt={activeLightbox.caption}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[70dvh] max-w-full rounded-xl object-contain border border-amber-300/40 shadow-2xl"
              />

              {uploadedPhotos.length > 1 && (
                <button
                  type="button"
                  aria-label="下一张"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % uploadedPhotos.length);
                  }}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-amber-200 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <p className="mt-4 text-sm sm:text-base font-card-serif text-[#fff8f2]">
              {activeLightbox.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
