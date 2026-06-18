"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { MEMORIES } from "@/app/libs/data";
import { Memory } from "@/app/types";

const typeBadge: Record<"game" | "chat", string> = {
  game: "bg-blue-500/80 backdrop-blur-sm",
  chat: "bg-pink/80 backdrop-blur-sm",
};

const typeText: Record<"game" | "chat", string> = {
  game: "🎮 Gaming",
  chat: "💬 Chat",
};

function Lightbox({
  memory,
  onClose,
}: {
  memory: Memory;
  onClose: () => void;
}) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const prev = () => setPhotoIndex((i) => Math.max(0, i - 1));
  const next = () => setPhotoIndex((i) => Math.min(memory.photos.length - 1, i + 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      />

      {/* content */}
      <div className="relative z-10 flex flex-col h-full">

        {/* top bar */}
        <div className="flex items-center justify-between px-5 pt-12 pb-4">
          <div className="flex flex-col">
            <span className="text-white text-sm font-semibold">{memory.caption.split("—")[0].trim()}</span>
            <span className="text-white/40 text-[10px] mt-0.5">{memory.date}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 text-lg"
          >
            ×
          </button>
        </div>

        {/* photo */}
        <div
          className="flex-1 relative mx-5 rounded-2xl overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <Image
            src={memory.photos[photoIndex]}
            alt={`${memory.caption} ${photoIndex + 1}`}
            fill
            className="object-contain"
            sizes="100vw"
          />

          {/* left / right tap zones (desktop) */}
          {photoIndex > 0 && (
            <button
              onClick={prev}
              className="absolute left-0 top-0 bottom-0 w-1/3"
            />
          )}
          {photoIndex < memory.photos.length - 1 && (
            <button
              onClick={next}
              className="absolute right-0 top-0 bottom-0 w-1/3"
            />
          )}

          {/* arrow hints */}
          {memory.photos.length > 1 && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none">
              <span className={`text-white/50 text-xl transition-opacity ${photoIndex === 0 ? "opacity-0" : "opacity-100"}`}>‹</span>
              <span className={`text-white/50 text-xl transition-opacity ${photoIndex === memory.photos.length - 1 ? "opacity-0" : "opacity-100"}`}>›</span>
            </div>
          )}
        </div>

        {/* dots + counter */}
        <div className="flex flex-col items-center gap-2 py-5">
          {memory.photos.length > 1 && (
            <div className="flex items-center gap-1.5">
              {memory.photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIndex(i)}
                  className={`rounded-full h-1.5 transition-all duration-300 ${
                    i === photoIndex ? "w-5 bg-pink" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
          )}
          <p className="text-white/30 text-[10px]">
            {photoIndex + 1} / {memory.photos.length}
          </p>
          {memory.photos.length > 1 && (
            <p className="text-white/20 text-[9px]">swipe or tap sides to navigate</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MemoriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<Memory | null>(null);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.offsetWidth));
  };

  const scrollTo = (i: number) => {
    scrollRef.current?.scrollTo({
      left: i * (scrollRef.current?.offsetWidth ?? 0),
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="min-h-screen flex flex-col pt-14 pb-10 bg-gradient-to-br from-night via-[#1a1a3e] to-night">
        <div className="px-6 mb-6">
          <p className="text-[10px] uppercase tracking-[3px] font-medium mb-1 text-pink">
            Us, through a screen
          </p>
          <h2 className="text-3xl font-semibold text-white">Memories</h2>
          <p className="text-xs text-white/35 mt-1">scroll sideways →</p>
        </div>

        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex overflow-x-auto snap-x snap-mandatory flex-1 [scrollbar-width:none]"
        >
          {MEMORIES.map((mem) => (
            <div
              key={mem.id}
              className="snap-center shrink-0 w-full px-6 flex flex-col gap-4"
            >
              {/* photo card — clickable */}
              <button
                onClick={() => setLightbox(mem)}
                className="relative rounded-2xl overflow-hidden flex-1 min-h-[340px] bg-white/[0.04] border border-white/10 text-left w-full"
              >
                <Image
                  src={mem.photos[0]}
                  alt={mem.caption}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />

                <div className={`absolute top-3 left-3 text-white text-[10px] font-medium px-2.5 py-1 rounded-full ${typeBadge[mem.type]}`}>
                  {typeText[mem.type]}
                </div>

                {/* photo count badge */}
                {mem.photos.length > 1 && (
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-1 rounded-full flex items-center gap-1">
                    <span>⊞</span>
                    <span>{mem.photos.length}</span>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-night/85 to-transparent" />

                <div className="absolute bottom-3 inset-x-3 flex items-end justify-between">
                  <p className="text-white/60 text-[10px]">tap to view</p>
                  <p className="text-white/50 text-[10px]">{mem.date}</p>
                </div>
              </button>

              {/* caption */}
              <div className="rounded-2xl px-4 py-3 bg-white/[0.04] border border-white/[0.08]">
                <p className="text-sm text-white/80 leading-relaxed text-center italic">
                  "{mem.caption}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* dots */}
        <div className="flex justify-center items-center gap-1.5 mt-5 px-6">
          {MEMORIES.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={`rounded-full h-1.5 transition-all duration-300 ${
                active === i ? "w-5 bg-pink" : "w-1.5 bg-white/20"
              }`}
            />
          ))}
        </div>

        <p className="text-center text-[10px] text-white/25 mt-2">
          {active + 1} / {MEMORIES.length}
        </p>
      </section>

      {lightbox && (
        <Lightbox memory={lightbox} onClose={() => setLightbox(null)} />
      )}
    </>
  );
}