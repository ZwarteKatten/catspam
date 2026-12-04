import type { Rarity, Shoot, Vibe } from "../types";

export const RARITY_Q: Record<Rarity, number> = {
  common: 1,
  rare: 1.08,
  epic: 1.2,
  legendary: 1.35,
};

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "Standard",
  rare: "Premium",
  epic: "Exclusive",
  legendary: "Iconic",
};

export const VIBE_META: Record<Vibe, { label: string; emoji: string }> = {
  soft: { label: "Soft", emoji: "🌙" },
  bold: { label: "Bold", emoji: "🔥" },
  glam: { label: "Glam", emoji: "✨" },
  playful: { label: "Playful", emoji: "🌊" },
};

export const SHOOTS: Shoot[] = [
  {
    id: "s1",
    name: "Slow Morning",
    src: "/media/post-1.jpg",
    vibe: "soft",
    rarity: "rare",
    starter: true,
    note: "Oversized knit, unmade bed, one coffee.",
  },
  {
    id: "s2",
    name: "Red Room",
    src: "/media/post-2.jpg",
    vibe: "bold",
    rarity: "epic",
    starter: true,
    note: "The bar downtown. Red light, black dress.",
  },
  {
    id: "s3",
    name: "Leg Day",
    src: "/media/post-3.jpg",
    vibe: "bold",
    rarity: "common",
    starter: true,
    note: "Mirror selfie. No face, all attitude.",
  },
  {
    id: "s4",
    name: "Sunday Silk",
    src: "/media/post-4.jpg",
    vibe: "soft",
    rarity: "rare",
    starter: true,
    note: "White robe, window light, nowhere to be.",
  },
  {
    id: "s5",
    name: "Rooftop",
    src: "/media/post-5.jpg",
    vibe: "glam",
    rarity: "epic",
    starter: true,
    note: "Lace, denim, city lights behind you.",
  },
  {
    id: "s6",
    name: "Golden Hour",
    src: "/media/post-6.jpg",
    vibe: "glam",
    rarity: "common",
    starter: true,
    note: "Balcony, satin, the last light of the day.",
  },
  {
    id: "s7",
    name: "Wine & Lace",
    src: "/media/post-7.jpg",
    vibe: "soft",
    rarity: "rare",
    starter: true,
    note: "Close crop. Red nails. One glass in.",
  },
  {
    id: "s8",
    name: "Poolside",
    src: "/media/post-8.jpg",
    vibe: "playful",
    rarity: "common",
    starter: true,
    note: "Resort pool, straw hat, golden hour.",
  },
  {
    id: "s9",
    name: "Rain Check",
    src: "/media/post-9.jpg",
    vibe: "bold",
    rarity: "epic",
    starter: false,
    note: "Wet street, flash on, no umbrella.",
  },
  {
    id: "s10",
    name: "Road Trip",
    src: "/media/post-10.jpg",
    vibe: "playful",
    rarity: "rare",
    starter: false,
    note: "Desert highway. Denim. A borrowed car.",
  },
  {
    id: "s11",
    name: "Staircase",
    src: "/media/post-11.jpg",
    vibe: "glam",
    rarity: "epic",
    starter: false,
    note: "Red silk on the hotel stairs. Low light.",
  },
  {
    id: "s12",
    name: "Off Season",
    src: "/media/post-12.jpg",
    vibe: "soft",
    rarity: "legendary",
    starter: false,
    note: "Empty beach, sundress, wind in your hair.",
  },
];

export const SHOOT_BY_ID: Record<string, Shoot> = Object.fromEntries(
  SHOOTS.map((shoot) => [shoot.id, shoot]),
);

export const SHOOT_ORDER = SHOOTS.filter((shoot) => !shoot.starter).map((shoot) => shoot.id);
