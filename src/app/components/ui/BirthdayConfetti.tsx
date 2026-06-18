"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function BirthdayConfetti() {
  const [show, setShow] = useState(false);
  const hasRun = useRef(false);

  const launchConfetti = () => {
    // burst pertama — dari kiri & kanan bawah
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 1 },
      colors: ["#D4537E", "#FFB7C5", "#ffffff", "#FFD700", "#C8A2C8"],
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 1 },
      colors: ["#D4537E", "#FFB7C5", "#ffffff", "#FFD700", "#C8A2C8"],
    });

    // burst kedua sedikit delay — dari tengah atas
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { x: 0.5, y: 0.2 },
        colors: ["#D4537E", "#FFB7C5", "#ffffff", "#FFD700", "#B5D5C5"],
        scalar: 1.2,
      });
    }, 300);

    // burst ketiga — shower dari atas
    setTimeout(() => {
      const end = Date.now() + 2000;
      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 90,
          spread: 120,
          origin: { x: Math.random(), y: 0 },
          colors: ["#D4537E", "#FFB7C5", "#FFD700", "#ffffff"],
          gravity: 0.8,
          scalar: 0.9,
          drift: Math.random() * 0.4 - 0.2,
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }, 600);
  };

  useEffect(() => {
    if (hasRun.current) return;

    const checkBirthday = () => {
      // cek jam Malaysia (MYT = UTC+8)
      const now = new Date();
      const myt = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kuala_Lumpur" })
      );

      const isBirthday = myt.getMonth() === 5 && myt.getDate() === 19; // June 19

      if (isBirthday) {
        hasRun.current = true;
        setShow(true);

        // launch langsung
        launchConfetti();

        // launch lagi tiap 6 detik selama 30 detik pertama
        let count = 0;
        const repeat = setInterval(() => {
          count++;
          launchConfetti();
          if (count >= 1) clearInterval(repeat);
        }, 6000);
      }
    };

    checkBirthday();
  }, []);

  if (!show) return null;

  return (
    <>
      {/* backdrop — klik di sini untuk dismiss */}
      <div
        className="fixed inset-0 z-50 cursor-pointer"
        onClick={() => setShow(false)}
        style={{
          background: "rgba(0,0,0,0.01)", // invisible tapi tetap clickable
        }}
      />

      {/* overlay glow */}
      <div
        className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center"
        style={{ paddingBottom: "80px" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at center, #D4537E 0%, transparent 70%)",
          }}
        />

        {/* birthday message card */}
        <div
          className="relative z-10 pointer-events-auto text-center px-8 py-6 rounded-3xl"
          style={{
            background: "rgba(15,12,41,0.85)",
            border: "1px solid rgba(212,83,126,0.4)",
            backdropFilter: "blur(16px)",
            animation: "fadeUp 0.6s ease forwards",
          }}
        >
          <p className="text-4xl mb-2">🎂</p>
          <h2
            className="font-serif text-3xl text-white mb-1"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Happy Birthday,
          </h2>
          <h2
            className="font-serif text-3xl mb-3"
            style={{
              color: "var(--pink)",
              fontFamily: "var(--font-playfair)",
            }}
          >
            Angel Junia ♡
          </h2>
          <p className="text-xs text-white/50 leading-relaxed">
            22 years of you existing in this world. <br />
            I'm so glad you do.
          </p>

          {/* close hint */}
          <p className="text-[10px] text-white/25 mt-4">
            tap anywhere to close
          </p>
        </div>
      </div>
    </>
  );
}