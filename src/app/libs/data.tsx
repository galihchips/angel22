import type { TimelineItem, Memory, NavItem } from "@/app/types";

export const NAV_ITEMS: NavItem[] = [
  { id: "home",     label: "Home",     icon: "🏠" },
  { id: "story",    label: "Story",    icon: "💫" },
  { id: "memories", label: "Memories", icon: "📸" },
  { id: "letter",   label: "Letter",   icon: "💌" },
  { id: "meet",     label: "Meet",     icon: "✈️" },
];

export const HER_NAME = "Angel Junia";
export const HER_BIRTHDAY = "2004-06-19";
export const MEET_DATE = "2027-01-01T00:00:00+07:00"; // ganti sesuai rencana
export const DISTANCE_KM = 1724;

// Ganti dengan Spotify embed URL kamu nanti
export const SONG_EMBED_URL = "https://www.youtube.com/embed/3J-0MJIlLeA";
export const SONG_TITLE = "Geeks - Officially missing you, too";

export const TIMELINE: TimelineItem[] = [
  {
    id: "1",
    when: "July 5, 2024",
    emoji: "🕹️",
    title: "Met in AyoDance Mobile",
    description:
      "It started with a perfect combo battle in sync mode. But one thing caught my eye — your pouty profile picture that was weirdly adorable. Somehow, that was the beginning of everything.",
    variant: "default",
  },
  {
    id: "2",
    when: "July 2024",
    emoji: "💬",
    title: "\"haiii\" — the first message",
    description:
      "After stalking your profile for way too long (okay, embarrassingly long), I finally made the first move on LINE. Just one word. But from that one word, thousands of messages followed.",
    variant: "default",
  },
  {
    id: "3",
    when: "2024",
    emoji: "🎮",
    title: "Gaming together, over and over",
    description:
      "AyoDance, Mobile Legends with your friends, Roblox — layer by layer, your world opened up. And every session, logging off got harder and harder.",
    variant: "default",
  },
  {
    id: "4",
    when: "2024",
    emoji: "💍",
    title: "Couple & wedding in AyoDance",
    description:
      "Wrecking people in their own rooms, upgrading our ring, matching avatars, couple background — if this isn't 21st century romance, I don't know what is.",
    variant: "love",
  },
  {
    id: "5",
    when: "One memorable day",
    emoji: "📞",
    title: "First call — and your voice was hilarious",
    description:
      "You could barely call because you're always around family. So when it finally happened, it felt like a moment. Your voice was kind of squeaky, like a little kid — and somehow that made it even cuter.",
    variant: "default",
  },
  {
    id: "6",
    when: "All the time",
    emoji: "🍱",
    title: "Pap-ing & updating real life",
    description:
      "What you're eating, where you are, what you're up to. Small things that slowly made me feel like part of your days — and you a part of mine.",
    variant: "default",
  },
  {
    id: "7",
    when: "A few times",
    emoji: "🌧️",
    title: "Arguments, deep talks & getting closer",
    description:
      "It wasn't always smooth. There were arguments, late-night deep talks. But every storm made us understand each other better — and this thing between us harder to ignore.",
    variant: "love",
  },
  {
    id: "8",
    when: "Right now",
    emoji: "❤️",
    title: "Something that feels very real",
    description:
      "Both focused on work, sharing moments, checking in on each other. You told me this is the first time you've ever been this close to a guy. That's not a small thing to me.",
    variant: "love",
  },
  {
    id: "9",
    when: "2027",
    emoji: "✈️",
    title: "Meeting — for the very first time",
    description:
      "We've decided. 2027, when you're ready. And somehow, waiting has never felt this heavy — and this worth it — at the same time.",
    variant: "future",
  },
];

export const MEMORIES: Memory[] = [
  {
    id: "1",
    type: "game",
    photos: [
      "/images/ss/IMG_0211.PNG",
      "/images/ss/IMG_0212.PNG",
    ],
    caption: "Sync mode room — where it all started with a combo battle 🕹️",
    date: "Jul 2024",
  },
  {
    id: "2",
    type: "chat",
    photos: [
      "/images/ss/IMG_0553.jpg",
    ],
    caption: "\"haiii\" — the one word that changed everything 💬",
    date: "Jul 2024",
  },
  {
    id: "3",
    type: "game",
    photos: [
      "/images/ss/IMG_3716.PNG",
      "/images/ss/IMG_3783.PNG",
      "/images/ss/IMG_3784.PNG",
      "/images/ss/IMG_3924.PNG",
    ],
    caption: "Playing ML with you every night",
    date: "2024 - 2026",
  },
  {
    id: "4",
    type: "game",
    photos: [
      "/images/ss/IMG_0243.PNG",
    ],
    caption: "AyoDance wedding — officially wrecking people in their own rooms 💍",
    date: "2024 - 2025",
  },
  {
    id: "5",
    type: "chat",
    photos: [
      "/images/ss/IMG_0558.jpg",
      "/images/ss/IMG_0559.jpg",
    ],
    caption: "Daily pap-ing — what are you eating, where are you 🍱",
    date: "2024 - 2026",
  },
  {
    id: "6",
    type: "game",
    photos: [
       "/images/ss/IMG_0554.JPG",
       "/images/ss/IMG_0555.JPG",
       "/images/ss/IMG_0556.JPG",
    ],
    caption: "Roblox together — because one game was never enough 🎮",
    date: "2024 - 2026",
  },
];