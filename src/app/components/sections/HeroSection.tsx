"use client";

import { HER_BIRTHDAY, HER_NAME } from "@/app/libs/data";
import { useEffect, useState } from "react";
import Clock from "../ui/Clock";
import CountdownTimer from "../ui/CountdownTimer";
import BirthdayConfetti from "../ui/BirthdayConfetti";

function Stars() {
  const [stars, setStars] = useState<
    {
      size: number;
      x: number;
      y: number;
      delay: number;
      dur: number;
      opacity: number;
    }[]
  >([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 40 }).map(() => ({
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        dur: 2 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.5,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: s.size,
            height: s.size,
            left: `${s.x}%`,
            top: `${s.y}%`,
            opacity: s.opacity,
            animation: `pulse ${s.dur}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
function checkIsBirthday(): boolean {
  const now = new Date();
  const myt = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" })
  );
  const [, mo, d] = HER_BIRTHDAY.split("-").map(Number);
  return myt.getMonth() === mo - 1 && myt.getDate() === d;
}

function getBirthdayTarget(): Date {
  const now = new Date();
  const [, mo, d] = HER_BIRTHDAY.split("-").map(Number);
  const isTodayBirthday = checkIsBirthday();
  const target = new Date(now.getFullYear(), mo - 1, d);
  if (!isTodayBirthday && now >= target) {
    target.setFullYear(target.getFullYear() + 1);
  }
  return target;
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [target] = useState(getBirthdayTarget);
  const [isBirthday, setIsBirthday] = useState(false);

  useEffect(() => {
    setMounted(true);
    const check = () => setIsBirthday(checkIsBirthday());
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);

  const firstName = HER_NAME.split(" ")[0];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      <Stars />
      <BirthdayConfetti />

      <div className="relative z-10 flex flex-col items-center gap-5 w-full max-w-sm">

        <div className="flex items-center gap-2 w-full justify-center">
          <div className="flex items-center gap-2 bg-white/[0.08] border border-white/15 rounded-full px-3 py-1.5 text-xs text-white/80">
            <span>🇲🇾</span> Kuching
          </div>
          <div className="flex-1 max-w-[48px] relative h-px border-t-2 border-dashed border-pink/60">
            <div className="absolute w-2 h-2 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-pink shadow-[0_0_6px_var(--pink)]" />
          </div>
          <div className="flex-1 max-w-[48px] relative h-px border-t-2 border-dashed border-pink/60">
            <div className="absolute w-2 h-2 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-pink shadow-[0_0_6px_var(--pink)]" />
          </div>
          <div className="flex items-center gap-2 bg-white/[0.08] border border-white/15 rounded-full px-3 py-1.5 text-xs text-white/80">
            <span>🇮🇩</span> Jakarta
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-[3px] font-medium text-pink">
          Happy 22nd Birthday
        </p>

        <div>
          <h1 className="font-serif text-5xl font-normal text-white leading-tight">
            {firstName}
          </h1>
          <h1 className="font-serif text-5xl font-normal leading-tight text-pink">
            Junia
          </h1>
        </div>

        <p className="text-xs text-white/40 -mt-2">
          June 19, 2004 · Two worlds, one heart
        </p>

        {mounted && (
          <div className="grid grid-cols-2 gap-3 w-full animate-fadeUp">
            <Clock
              timezone="Asia/Kuala_Lumpur"
              label="Her time"
              sublabel="MYT · Malaysia"
            />
            <Clock
              timezone="Asia/Jakarta"
              label="My time"
              sublabel="WIB · Indonesia"
            />
          </div>
        )}

        {mounted && (
          <div className="flex flex-col items-center gap-2">
            {isBirthday ? (
              <div className="flex flex-col items-center gap-2">
                <p className="text-2xl">🎉🎂🎉</p>
                <p className="font-serif text-base text-white/80 italic">
                  Today is the day!
                </p>
                <p className="text-[10px] text-white/40">
                  Happy 22nd, Angel ♡
                </p>
              </div>
            ) : (
              <>
                <p className="text-[9px] uppercase tracking-[2px] text-white/30">
                  Birthday countdown
                </p>
                <CountdownTimer targetDate={target} variant="birthday" />
              </>
            )}
          </div>
        )}

        <p className="text-[10px] text-white/20 mt-2 tracking-wide">
          swipe the nav below to explore ↓
        </p>
      </div>
    </section>
  );
}