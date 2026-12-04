export type Tab = "profile" | "dms" | "studio" | "wallet" | "insights";

export type Vibe = "soft" | "bold" | "glam" | "playful";
export type Rarity = "common" | "rare" | "epic" | "legendary";
export type CaptionVibe = Vibe | "neutral";

export interface Shoot {
  id: string;
  name: string;
  src: string;
  vibe: Vibe;
  rarity: Rarity;
  starter: boolean;
  note: string;
}

export interface Post {
  id: string;
  shootId: string;
  caption: string;
  vibe: CaptionVibe;
  price: number;
  likes: number;
  buyers: number;
  revenue: number;
  tips: number;
  fansGained: number;
  viral: boolean;
  day: number;
  seed?: boolean;
  unlocked?: boolean;
}

export type EffectKind =
  | "quality"
  | "revenue"
  | "fans"
  | "conversion"
  | "subs"
  | "energy"
  | "cashPerDay"
  | "fansPerDay"
  | "hype"
  | "tier75"
  | "tier120";

export interface UpgradeEffect {
  kind: EffectKind;
  value: number;
}

export type UpgradeCategory = "studio" | "content" | "business" | "hype";

export interface Upgrade {
  id: string;
  name: string;
  emoji: string;
  category: UpgradeCategory;
  blurb: string;
  cost: number;
  growth: number;
  maxLevel: number;
  unlockLevel: number;
  effect: UpgradeEffect[];
}

export interface FanMessage {
  id: string;
  from: string;
  handle: string;
  color: string;
  text: string;
  tip: number;
  day: number;
  read: boolean;
  replies: string[];
}

export interface Achievement {
  id: string;
  name: string;
  emoji: string;
  blurb: string;
  reward: number;
  goalText: string;
  test: (state: GameState) => boolean;
}

export interface GameState {
  version: number;
  cash: number;
  fans: number;
  subs: number;
  subPrice: number;
  energy: number;
  day: number;
  hype: number;
  level: number;
  xp: number;
  posts: Post[];
  messages: FanMessage[];
  upgrades: Record<string, number>;
  shootUses: Record<string, number>;
  ownedShootIds: string[];
  achievements: string[];
  lifetimeRevenue: number;
  monthRevenue: number;
  monthSubsRevenue: number;
  monthPassiveRevenue: number;
  monthBonusRevenue: number;
  totalPosts: number;
  bestPost: number;
  viralCount: number;
  started: boolean;
  createdAt: number;
}

export interface Derived {
  quality: number;
  revenue: number;
  fans: number;
  conversion: number;
  subs: number;
  maxEnergy: number;
  cashPerDay: number;
  fansPerDay: number;
  hypePerPost: number;
  tipRate: number;
  tiers: number[];
  shootBonus: number;
}

export interface PostOutcome {
  post: Post;
  revenue: number;
  buyers: number;
  fansGained: number;
  likes: number;
  xpGain: number;
  levelsGained: number;
  newLevel: number;
  levelCash: number;
  viral: boolean;
  event: { title: string; text: string; cash: number; fans: number; hype: number } | null;
  achievements: Achievement[];
  unlockedUpgrades: Upgrade[];
  dm: FanMessage | null;
}

export interface DayReport {
  subIncome: number;
  passive: number;
  fanGrowth: number;
  subs: number;
  achievements: Achievement[];
  day: number;
}

export type ToastKind = "post" | "event" | "level" | "achievement" | "shoot" | "info" | "day";

export interface Toast {
  id: string;
  kind: ToastKind;
  title: string;
  body?: string;
  emoji?: string;
}
