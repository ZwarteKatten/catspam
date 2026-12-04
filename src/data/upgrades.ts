import type { Upgrade, UpgradeEffect } from "../types";

export const UPGRADES: Upgrade[] = [
  // ---------------------------------------------------------------- studio
  {
    id: "ringlight",
    name: "Ring Light",
    emoji: "💡",
    category: "studio",
    blurb: "Even, unforgiving, slightly blinding. Suddenly everything looks expensive.",
    cost: 900,
    growth: 2.25,
    maxLevel: 5,
    unlockLevel: 1,
    effect: [{ kind: "quality", value: 0.05 }],
  },
  {
    id: "camera",
    name: "Pro Camera",
    emoji: "📷",
    category: "studio",
    blurb: "Your phone was fine. This is not fine, this is a cover shoot.",
    cost: 4500,
    growth: 2.2,
    maxLevel: 5,
    unlockLevel: 3,
    effect: [{ kind: "quality", value: 0.09 }],
  },
  {
    id: "studio",
    name: "Studio Space",
    emoji: "🪞",
    category: "studio",
    blurb: "An actual room with a lock on the door. One more upload a day.",
    cost: 24000,
    growth: 2.4,
    maxLevel: 3,
    unlockLevel: 6,
    effect: [
      { kind: "quality", value: 0.14 },
      { kind: "energy", value: 1 },
    ],
  },
  {
    id: "backdrop",
    name: "Neon Backdrop",
    emoji: "🌈",
    category: "studio",
    blurb: "Purple light, pink light, one very expensive sheet of acrylic.",
    cost: 90000,
    growth: 2.35,
    maxLevel: 5,
    unlockLevel: 9,
    effect: [{ kind: "quality", value: 0.1 }],
  },

  // --------------------------------------------------------------- content
  {
    id: "lingerie",
    name: "Lingerie Sponsor",
    emoji: "🖤",
    category: "content",
    blurb: "A brand sends a box every month. You keep what fits and sell the rest.",
    cost: 1200,
    growth: 2.2,
    maxLevel: 5,
    unlockLevel: 1,
    effect: [
      { kind: "quality", value: 0.06 },
      { kind: "hype", value: 1 },
    ],
  },
  {
    id: "editor",
    name: "Editor",
    emoji: "🎞️",
    category: "content",
    blurb: "Someone else colour-grades your sets at 2am. Worth every cent.",
    cost: 2800,
    growth: 2.2,
    maxLevel: 5,
    unlockLevel: 2,
    effect: [{ kind: "quality", value: 0.05 }],
  },
  {
    id: "bookshoot",
    name: "Book a Shoot",
    emoji: "📸",
    category: "content",
    blurb: "A new location, a new look, a new set for the library.",
    cost: 6000,
    growth: 1.7,
    maxLevel: 4,
    unlockLevel: 2,
    effect: [{ kind: "fans", value: 0.04 }],
  },

  // -------------------------------------------------------------- business
  {
    id: "dm",
    name: "Auto-DM Bot",
    emoji: "🤖",
    category: "business",
    blurb: "\"hey baby\" sent 4,000 times. Somehow it still converts.",
    cost: 9000,
    growth: 2.25,
    maxLevel: 5,
    unlockLevel: 2,
    effect: [{ kind: "conversion", value: 0.1 }],
  },
  {
    id: "merch",
    name: "Merch Drop",
    emoji: "👕",
    category: "business",
    blurb: "A hoodie with your logo on it. Passive income, active fans.",
    cost: 11000,
    growth: 1.9,
    maxLevel: 8,
    unlockLevel: 3,
    effect: [{ kind: "cashPerDay", value: 1200 }],
  },
  {
    id: "bundles",
    name: "Bundle Deals",
    emoji: "🎁",
    category: "business",
    blurb: "Three sets, one price. The math is fake but the money is real.",
    cost: 22000,
    growth: 2.3,
    maxLevel: 5,
    unlockLevel: 4,
    effect: [{ kind: "revenue", value: 0.14 }],
  },
  {
    id: "paywall75",
    name: "Premium Paywall",
    emoji: "🔓",
    category: "business",
    blurb: "Unlocks a $75 price tier. Some people simply have money.",
    cost: 38000,
    growth: 2,
    maxLevel: 1,
    unlockLevel: 4,
    effect: [{ kind: "tier75", value: 1 }],
  },
  {
    id: "manager",
    name: "Manager",
    emoji: "📋",
    category: "business",
    blurb: "Takes 15%, gets you 16% more subscribers. Do not question the maths.",
    cost: 55000,
    growth: 2.35,
    maxLevel: 5,
    unlockLevel: 6,
    effect: [{ kind: "subs", value: 0.16 }],
  },
  {
    id: "podcast",
    name: "Podcast",
    emoji: "🎙️",
    category: "business",
    blurb: "Episode 84: you talked about dating for 40 minutes. Charted.",
    cost: 70000,
    growth: 2.2,
    maxLevel: 5,
    unlockLevel: 5,
    effect: [{ kind: "fansPerDay", value: 0.0015 }],
  },
  {
    id: "paywall120",
    name: "Whale Paywall",
    emoji: "🐋",
    category: "business",
    blurb: "Unlocks a $120 tier for the people who reply to every message.",
    cost: 160000,
    growth: 2,
    maxLevel: 1,
    unlockLevel: 8,
    effect: [{ kind: "tier120", value: 1 }],
  },

  // ------------------------------------------------------------------ hype
  {
    id: "espresso",
    name: "Espresso Machine",
    emoji: "☕",
    category: "hype",
    blurb: "One more upload a day. Your hands are shaking but the content flows.",
    cost: 8000,
    growth: 2.2,
    maxLevel: 4,
    unlockLevel: 3,
    effect: [{ kind: "energy", value: 1 }],
  },
  {
    id: "tiktok",
    name: "TikTok Account",
    emoji: "📱",
    category: "hype",
    blurb: "Fifteen seconds of eye contact with a trending sound. The algorithm obeys.",
    cost: 48000,
    growth: 2.4,
    maxLevel: 3,
    unlockLevel: 4,
    effect: [{ kind: "fans", value: 0.18 }],
  },
  {
    id: "collab",
    name: "Collab: Luna Vale",
    emoji: "🤝",
    category: "hype",
    blurb: "Two creators, one hotel suite, everyone's followers in the replies.",
    cost: 95000,
    growth: 2.5,
    maxLevel: 3,
    unlockLevel: 7,
    effect: [
      { kind: "conversion", value: 0.12 },
      { kind: "fans", value: 0.08 },
    ],
  },
  {
    id: "pr",
    name: "PR Agency",
    emoji: "📰",
    category: "hype",
    blurb: "They got you a profile in a magazine you have never heard of.",
    cost: 200000,
    growth: 2.6,
    maxLevel: 3,
    unlockLevel: 9,
    effect: [{ kind: "revenue", value: 0.16 }],
  },
  {
    id: "billboard",
    name: "Sunset Billboard",
    emoji: "🏙️",
    category: "hype",
    blurb: "Forty feet of you over Sunset. Commuters have questions. New followers do not.",
    cost: 620000,
    growth: 3,
    maxLevel: 2,
    unlockLevel: 11,
    effect: [{ kind: "fans", value: 0.3 }],
  },
];

export const UPGRADE_BY_ID: Record<string, Upgrade> = Object.fromEntries(
  UPGRADES.map((upgrade) => [upgrade.id, upgrade]),
);

export const MAX_LEVELS: Record<string, number> = Object.fromEntries(
  UPGRADES.map((upgrade) => [upgrade.id, upgrade.maxLevel]),
);

export const CATEGORY_META: Record<
  Upgrade["category"],
  { label: string; emoji: string }
> = {
  studio: { label: "Studio", emoji: "🎬" },
  content: { label: "Content", emoji: "📸" },
  business: { label: "Business", emoji: "💸" },
  hype: { label: "Marketing", emoji: "🚀" },
};

export const EFFECT_LABEL: Record<UpgradeEffect["kind"], (value: number) => string> = {
  quality: (v) => `+${Math.round(v * 100)}% content quality`,
  revenue: (v) => `+${Math.round(v * 100)}% revenue per post`,
  fans: (v) => `+${Math.round(v * 100)}% fan growth`,
  conversion: (v) => `+${Math.round(v * 100)}% buyer conversion`,
  subs: (v) => `+${Math.round(v * 100)}% subscribers`,
  energy: (v) => `+${v} ${v === 1 ? "upload" : "uploads"} per day`,
  cashPerDay: (v) => `+$${v.toLocaleString("en-US")}/day passive income`,
  fansPerDay: (v) => `+${(v * 100).toFixed(2)}% fans per day`,
  hype: (v) => `+${v} hype per post`,
  tier75: () => "Unlocks the $75 price tier",
  tier120: () => "Unlocks the $120 price tier",
};

export function describeEffects(upgrade: Upgrade, level = 1): string[] {
  return upgrade.effect.map((effect) =>
    EFFECT_LABEL[effect.kind](
      effect.kind === "energy" || effect.kind === "cashPerDay" || effect.kind === "hype"
        ? effect.value * level
        : effect.value,
    ),
  );
}

export function upgradeCost(upgrade: Upgrade, level: number): number {
  const raw = upgrade.cost * Math.pow(upgrade.growth, level);
  const rounded = raw < 10000 ? Math.round(raw / 100) * 100 : Math.round(raw / 1000) * 1000;
  return Math.max(upgrade.cost, rounded);
}
