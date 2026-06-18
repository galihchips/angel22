"use client";

import { useState } from "react";
import HeroSection from "./components/sections/HeroSection";
import StorySection from "./components/sections/StorySection";
import MemoriesSection from "./components/sections/MemoriesSection";
import LetterSection from "./components/sections/LetterSection";
import MeetSection from "./components/sections/MeetSection";
import BottomNav from "./components/BottomNav";
export default function Home() {
  const [active, setActive] = useState("home");

  const renderSection = () => {
    switch (active) {
      case "home":     return <HeroSection />;
      case "story":    return <StorySection />;
      case "memories": return <MemoriesSection />;
      case "letter":   return <LetterSection />;
      case "meet":     return <MeetSection />;
      default:         return <HeroSection />;
    }
  };

  return (
    <main className="relative min-h-screen bg-night overflow-hidden">
      <div className="pb-24">
        {renderSection()}
      </div>
      <BottomNav active={active} onChange={setActive} />
    </main>
  );
}