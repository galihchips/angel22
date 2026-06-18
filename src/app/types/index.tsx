export type NavItem = {
  id: string;
  label: string;
  icon: string;
};

export type TimelineItem = {
  id: string;
  when: string;
  emoji: string;
  title: string;
  description: string;
  variant?: "default" | "love" | "future";
};

export type Memory = {
  id: string;
  type: "game" | "chat";
  photos: string[];
  caption: string;
  date: string;
};