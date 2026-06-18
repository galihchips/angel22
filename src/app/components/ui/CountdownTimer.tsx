"use client";

import { useEffect, useState } from "react";

type Unit = { label: string; value: string };
type Props = {
  targetDate: Date;
  variant?: "birthday" | "meet";
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getUnits(diff: number, variant: "birthday" | "meet"): Unit[] {
  if (diff <= 0) return [];
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  if (variant === "meet") {
    return [
      { label: "days", value: String(d) },
      { label: "hours", value: pad(h) },
      { label: "mins", value: pad(m) },
    ];
  }
  return [
    { label: "days", value: pad(d) },
    { label: "hrs", value: pad(h) },
    { label: "min", value: pad(m) },
    { label: "sec", value: pad(s) },
  ];
}

export default function CountdownTimer({
  targetDate,
  variant = "birthday",
}: Props) {
  const [units, setUnits] = useState<Unit[]>([]);
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const tick = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setPassed(true);
        setUnits([]);
        return;
      }
      setUnits(getUnits(diff, variant));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate, variant]);

  if (passed) {
    return (
      <p className="text-white/50 text-sm italic">
        {variant === "birthday" ? "Today is the day! 🎂" : "The wait is over! ✈️"}
      </p>
    );
  }

  const isBig = variant === "meet";

  return (
    <div className="flex items-end gap-2">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-end gap-2">
          <div
            className={`flex flex-col items-center ${
              isBig
                ? "bg-white/5 border border-white/8 rounded-2xl px-4 py-3 min-w-[72px]"
                : "bg-pink-dim border border-pink-border rounded-xl px-3 py-2 min-w-[52px]"
            }`}
            style={
              !isBig
                ? {
                    background: "rgba(212,83,126,0.1)",
                    borderColor: "rgba(212,83,126,0.25)",
                  }
                : {}
            }
          >
            <span
              className={`font-medium text-white font-mono tabular-nums leading-none ${
                isBig ? "text-3xl" : "text-xl"
              }`}
            >
              {u.value}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-white/35 mt-1.5">
              {u.label}
            </span>
          </div>
          {!isBig && i < units.length - 1 && (
            <span
              className="text-lg pb-2 animate-blink"
              style={{ color: "var(--pink)" }}
            >
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}