"use client";

import { useEffect, useState } from "react";

type Props = {
  timezone: string;
  label: string;
  sublabel: string;
};

export default function Clock({ timezone, label, sublabel }: Props) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const t = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
      const h = String(t.getHours()).padStart(2, "0");
      const m = String(t.getMinutes()).padStart(2, "0");
      setTime(`${h}:${m}`);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [timezone]);

  return (
    <div className="flex flex-col items-center gap-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
      <span className="text-[10px] uppercase tracking-widest text-white/35">
        {label}
      </span>
      <span className="text-2xl font-medium text-white font-mono tabular-nums">
        {time}
      </span>
      <span className="text-[10px]" style={{ color: "var(--pink)" }}>
        {sublabel}
      </span>
    </div>
  );
}