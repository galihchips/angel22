"use client";

import { TIMELINE } from "@/app/libs/data";
import { TimelineItem } from "@/app/types";

const variantStyles: Record<
  NonNullable<TimelineItem["variant"]>,
  { border: string; bg: string }
> = {
  default: {
    border: "border-l-pink",
    bg: "bg-white",
  },
  love: {
    border: "border-l-red-300",
    bg: "bg-red-50",
  },
  future: {
    border: "border-l-green-400",
    bg: "bg-green-50",
  },
};

const dotStyles: Record<
  NonNullable<TimelineItem["variant"]>,
  string
> = {
  default: "bg-pink ring-1 ring-pink",
  love: "bg-red-300 ring-1 ring-red-400",
  future: "bg-green-400 ring-1 ring-green-400",
};

const whenStyles: Record<
  NonNullable<TimelineItem["variant"]>,
  string
> = {
  default: "text-pink/60",
  love: "text-red-300/80",
  future: "text-green-500/80",
};

export default function StorySection() {
  return (
    <section className="min-h-screen px-6 pt-14 pb-10 bg-cream">
      <div className="max-w-sm mx-auto">

        <p className="text-[10px] uppercase tracking-[3px] font-medium mb-1 text-pink">
          How we got here
        </p>
        <h2 className="text-3xl font-semibold text-[#2d2020] mb-8">
          Our story so far
        </h2>

        <div className="relative pl-4">
          <div className="absolute left-[3px] top-2 bottom-2 w-px bg-gradient-to-b from-pink to-pink/10" />

          {TIMELINE.map((item) => {
            const v = item.variant ?? "default";
            const styles = variantStyles[v];
            return (
              <div key={item.id} className="relative mb-5 pl-5">
                <div
                  className={`absolute -left-[17px] top-[5px] w-[10px] h-[10px] rounded-full border-2 border-cream ${dotStyles[v]}`}
                />

                <p className={`text-[9px] uppercase tracking-[1px] mb-1.5 font-medium ${whenStyles[v]}`}>
                  {item.when}
                </p>

                <div className={`${styles.bg} border border-pink/10 rounded-r-xl p-3 border-l-[3px] ${styles.border}`}>
                  <p className="text-sm font-semibold text-[#2d2020] mb-1">
                    <span className="mr-1.5">{item.emoji}</span>
                    {item.title}
                  </p>
                  <p className="text-xs text-[#7a5a5a] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-pink/40 mt-6 italic">
          "and the best part hasn't happened yet."
        </p>
      </div>
    </section>
  );
}