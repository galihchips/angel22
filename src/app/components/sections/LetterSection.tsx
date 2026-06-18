"use client";

import { HER_NAME, SONG_EMBED_URL, SONG_TITLE } from "@/app/libs/data";
import { useState } from "react";

export default function LetterSection() {
  const [showPlayer, setShowPlayer] = useState(false);
  const firstName = HER_NAME.split(" ")[0];

  return (
    <section className="min-h-screen px-5 pt-14 pb-10 bg-cream">
      <div className="max-w-sm mx-auto">

        <p className="text-[10px] uppercase tracking-[3px] font-medium mb-1 text-pink">
          For you
        </p>
        <h2 className="text-3xl font-semibold text-[#2d2020] mb-6">
          A birthday letter
        </h2>

        <div className="relative bg-white rounded-2xl px-6 py-7 border border-[#f0ddd5]">
          <div className="absolute -top-4 right-5 text-3xl select-none">🌹</div>
          <p className="text-xs text-[#9A7070] mb-4">June 19, 2026</p>

          <p className="text-xl font-semibold text-[#2d2020] mb-4">
            Dear {firstName},
          </p>

          <div className="space-y-3 text-[13px] text-[#5a3a3a] leading-[1.8] mb-5">
            <p>
              Today you turn 22, and I wish more than anything I could
              be there to celebrate with you in person. But since distance
              is still our reality — at least for now — I made you this instead.
            </p>
            <p>
              You came into my life through a screen, and somehow you made
              that tiny screen feel like the whole world. Every message,
              every call, every late-night game session — it's all been
              worth it. Every single one.
            </p>
            <p>
              I also want to say I'm sorry. These past few months I know
              I haven't shown up the way I used to — falling asleep before
              we could talk, not having the energy to game together, getting
              caught up in work more than I'd like. You deserved more of my
              time, and I'm carrying that with me.
            </p>
            <p>
              I hope this birthday feels as special as you are to me.
              And I hope 22 is the year we start counting down to
              something real.
            </p>
          </div>

          <p className="text-base font-medium mb-5 text-pink">
            With everything I've got, ♡
          </p>

          <div className="border-t border-[#f0ddd5] pt-4">
            {SONG_EMBED_URL ? (
              <div className="mb-4">
                {!showPlayer && (
                  <button
                    onClick={() => setShowPlayer(true)}
                    className="flex text-left items-center gap-2 text-xs rounded-full px-3 py-2 transition-all active:scale-95 bg-pink/[0.08] border border-pink/25 text-pink"
                  >
                    <span>▶</span>
                    <span>{`Play — ${SONG_TITLE}`}</span>
                  </button>
                )}

                {showPlayer && (
                  <div className="mt-3 rounded-xl overflow-hidden aspect-video">
                    <iframe
                      src={`${SONG_EMBED_URL}?autoplay=1`}
                      width="100%"
                      height="100%"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="rounded-xl"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs rounded-full px-3 py-2 mb-4 w-fit opacity-40 cursor-not-allowed bg-pink/5 border border-pink/20 text-pink">
                <span>♫</span>
                <span>Our song — coming soon</span>
              </div>
            )}

            <p className="text-[11px] text-[#9A7070] italic">
              p.s. — 2027 can't come soon enough.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}