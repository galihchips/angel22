"use client";

import { NAV_ITEMS } from "@/app/libs/data";

type Props = {
  active: string;
  onChange: (id: string) => void;
};

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-2 py-2 pb-safe bg-night-2/90 backdrop-blur-md border-t border-white/10">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`
              flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl
              transition-all duration-200 active:scale-90
              ${isActive ? "opacity-100" : "opacity-40"}
            `}
          >
            <span
              className={`text-xl transition-transform duration-200 ${
                isActive ? "scale-110" : "scale-100"
              }`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[10px] font-medium tracking-wide transition-colors duration-200 ${
                isActive ? "text-pink" : "text-white/50"
              }`}
              style={isActive ? { color: "var(--pink)" } : {}}
            >
              {item.label}
            </span>
            {isActive && (
              <span
                className="absolute -bottom-0 w-1 h-1 rounded-full"
                style={{ background: "var(--pink)" }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}