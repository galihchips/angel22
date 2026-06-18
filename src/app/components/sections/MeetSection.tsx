"use client";

import { DISTANCE_KM, HER_NAME, MEET_DATE } from "@/app/libs/data";
import { useEffect, useState } from "react";
import CountdownTimer from "../ui/CountdownTimer";

const WISH_PLACEHOLDER = "e.g. eat at the same table for once...";
const STORAGE_KEY = "angel-meet-wishes";

type Wish = {
  id: string;
  text: string;
};

export default function MeetSection() {
  const [wish, setWish] = useState("");
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [saved, setSaved] = useState(false);
  const meetTarget = new Date(MEET_DATE);
  const firstName = HER_NAME.split(" ")[0];

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setWishes(JSON.parse(stored));
      } catch {
        setWishes([]);
      }
    }
  }, []);

  const saveWish = () => {
    if (!wish.trim()) return;
    const newWish: Wish = { id: crypto.randomUUID(), text: wish.trim() };
    const updated = [...wishes, newWish];
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setWish("");
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const removeWish = (id: string) => {
    const updated = wishes.filter((w) => w.id !== id);
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center pb-10 pt-14 bg-gradient-to-br from-night to-[#1a1a3e]">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">

        <div>
          <p className="text-[10px] uppercase tracking-[3px] mb-2 text-pink">
            Saving the best for last
          </p>
          <h2 className="text-4xl font-semibold text-white leading-tight">
            See you soon,<br />
            <span className="text-pink">{firstName}</span>
          </h2>
          <p className="text-xs text-white/35 mt-2">
            Until we finally close the distance
          </p>
        </div>

        <CountdownTimer targetDate={meetTarget} variant="meet" />

        <div className="w-full rounded-2xl px-5 py-4 bg-white/[0.04] border border-white/[0.08]">
          <p className="text-[9px] uppercase tracking-[2px] text-white/30 mb-1">
            Distance between us
          </p>
          <p className="text-3xl font-medium text-white font-mono">
            {DISTANCE_KM.toLocaleString()} km
          </p>
          <p className="text-xs mt-1 text-pink/65">
            🇲🇾 ——————— 🇮🇩
          </p>
        </div>

        <div className="w-full rounded-2xl px-4 py-4 text-left bg-white/[0.04] border border-white/10">
          <p className="text-[10px] text-white/35 mb-2">
            ✍️ Things we'll do when we finally meet
          </p>

          <textarea
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder={WISH_PLACEHOLDER}
            rows={2}
            className="w-full text-xs text-white/70 placeholder-white/20 outline-none resize-none leading-relaxed bg-transparent"
          />

          <button
            onClick={saveWish}
            disabled={!wish.trim()}
            className={`mt-2 text-[11px] px-3 py-1.5 rounded-full transition-all active:scale-95 border disabled:opacity-30 disabled:cursor-not-allowed ${
              saved
                ? "bg-green-500/15 border-green-500/40 text-green-500"
                : "bg-pink/[0.12] border-pink/30 text-pink"
            }`}
          >
            {saved ? "✓ Saved" : "Save this wish"}
          </button>

          {wishes.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
              <p className="text-[9px] uppercase tracking-[1.5px] text-white/25 mb-1">
                {wishes.length} {wishes.length === 1 ? "wish" : "wishes"} saved
              </p>
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="flex items-start justify-between gap-2 bg-white/[0.03] rounded-lg px-3 py-2"
                >
                  <p className="text-xs text-white/70 leading-relaxed">
                    {w.text}
                  </p>
                  <button
                    onClick={() => removeWish(w.id)}
                    className="text-white/25 text-xs shrink-0 mt-0.5"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-[10px] text-white/20">
          Target · Somewhere in 2027 · 🇲🇾 🤝 🇮🇩
        </p>
      </div>
    </section>
  );
}