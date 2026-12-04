import { ACHIEVEMENTS } from "../data/achievements";
import { RARITY_Q, SHOOT_BY_ID, SHOOT_ORDER, SHOOTS } from "../data/shoots";
import { EVENTS } from "../data/events";
import { BASE_ACCOUNT, DM_LINES, DM_SENDERS, SEED_POSTS } from "../data/profile";
import { UPGRADES, UPGRADE_BY_ID, upgradeCost } from "../data/upgrades";
import type {
  Achievement,
  CaptionVibe,
  DayReport,
  Derived,
  FanMessage,
  GameState,
  Post,
  PostOutcome,
  Shoot,
  Upgrade,
} from "../types";

export const SAVE_VERSION = 1;
export const BASE_ENERGY = 8;
/** OnlyYours keeps 20%, like the platform it parodies. */
export const NET_RATE = 0.8;
const BASE_CONVERSION = 0.0004;
const BASE_SUB_RATE = 0.113;
const FREE_AD_RATE = 0.002;

export const SUB_PRICES = [4.99, 9.99, 19.99, 34.99];
export const POST_TIERS = [0, 5, 9, 15, 25, 40];

export interface PostInput {
  shootId: string;
  caption: string;
  vibe: CaptionVibe;
  price: number;
}

export interface PurchaseResult {
  next: GameState;
  ok: boolean;
  message: string;
  newShoot?: Shoot;
  achievements?: Achievement[];
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

const FIRST_MESSAGES: FanMessage[] = [
  {
    id: "dm-1",
    from: "marcus_v",
    handle: "marcus_v",
    color: "#ff5c8a",
    text: "the red room set ruined me. in a good way.",
    tip: 50,
    day: 0,
    read: false,
    replies: [],
  },
  {
    id: "dm-2",
    from: "the_sunday_guy",
    handle: "the_sunday_guy",
    color: "#7c5cff",
    text: "tipped you for the birthday thing — thank you, genuinely.",
    tip: 100,
    day: 0,
    read: false,
    replies: [],
  },
  {
    id: "dm-3",
    from: "sofia",
    handle: "sofia",
    color: "#8b5cf6",
    text: "new here. where do i start?",
    tip: 0,
    day: -1,
    read: false,
    replies: [],
  },
];

export function createInitialState(): GameState {
  return {
    version: SAVE_VERSION,
    cash: 12_000,
    fans: 248_000,
    subs: 28_000,
    subPrice: 9.99,
    energy: BASE_ENERGY,
    day: 1,
    hype: 34,
    level: 1,
    xp: 0,
    posts: SEED_POSTS.map((post) => ({ ...post })),
    messages: FIRST_MESSAGES.map((message) => ({ ...message, replies: [...message.replies] })),
    upgrades: {},
    shootUses: {},
    ownedShootIds: SHOOTS.filter((shoot) => shoot.starter).map((shoot) => shoot.id),
    achievements: [],
    lifetimeRevenue: 0,
    monthRevenue: 0,
    monthSubsRevenue: 0,
    monthPassiveRevenue: 0,
    monthBonusRevenue: 0,
    totalPosts: 0,
    bestPost: 0,
    viralCount: 0,
    started: false,
    createdAt: Date.now(),
  };
}

export function xpForLevel(level: number): number {
  return Math.round(100 * Math.pow(level, 1.2));
}

export function deriveStats(state: GameState): Derived {
  let quality = 1;
  let revenue = 1;
  let fans = 1;
  let conversion = 1;
  let subs = 1;
  let maxEnergy = BASE_ENERGY;
  let cashPerDay = 0;
  let fansPerDay = 0;
  let hypePerPost = 6;
  const tiers = [...POST_TIERS];

  for (const upgrade of UPGRADES) {
    const level = state.upgrades[upgrade.id] ?? 0;
    if (level <= 0) continue;
    for (const effect of upgrade.effect) {
      switch (effect.kind) {
        case "quality":
          quality += effect.value * level;
          break;
        case "revenue":
          revenue += effect.value * level;
          break;
        case "fans":
          fans += effect.value * level;
          break;
        case "conversion":
          conversion += effect.value * level;
          break;
        case "subs":
          subs += effect.value * level;
          break;
        case "energy":
          maxEnergy += effect.value * level;
          break;
        case "cashPerDay":
          cashPerDay += effect.value * level;
          break;
        case "fansPerDay":
          fansPerDay += effect.value * level;
          break;
        case "hype":
          hypePerPost += effect.value * level;
          break;
        case "tier75":
          tiers.push(75);
          break;
        case "tier120":
          tiers.push(120);
          break;
      }
    }
  }

  tiers.sort((a, b) => a - b);
  const extraShoots = Math.max(0, state.ownedShootIds.length - 8);
  const shootBonus = 1 + extraShoots * 0.03;

  return {
    quality,
    revenue,
    fans: fans * shootBonus,
    conversion,
    subs,
    maxEnergy,
    cashPerDay: Math.round(cashPerDay),
    fansPerDay,
    hypePerPost,
    tipRate: 0.14,
    tiers,
    shootBonus,
  };
}

function fanFactorForPrice(price: number): number {
  if (price <= 0) return 2.5;
  if (price <= 5) return 1.5;
  if (price <= 9) return 1;
  if (price <= 15) return 0.82;
  if (price <= 25) return 0.66;
  if (price <= 40) return 0.54;
  if (price <= 75) return 0.44;
  return 0.36;
}

interface QuoteOptions {
  luck?: number;
  viral?: boolean;
  noisy?: boolean;
}

interface Quote {
  quality: number;
  buyers: number;
  tips: number;
  revenue: number;
  fansGained: number;
}

/** The single source of truth for post economics: the composer preview and the real payout both use this. */
function quotePost(
  state: GameState,
  input: PostInput,
  derived: Derived,
  options: QuoteOptions = {},
): Quote {
  const shoot = SHOOT_BY_ID[input.shootId] ?? SHOOTS[0];
  const uses = state.shootUses[shoot.id] ?? 0;
  const freshness = 1 / (1 + uses * 0.2);
  const synergy = input.vibe === shoot.vibe ? 1.22 : input.vibe === "neutral" ? 1.05 : 0.96;
  const hypeFactor = 0.72 + (state.hype / 100) * 0.56;
  const noisy = options.noisy ?? true;
  const luck = options.luck ?? (noisy ? 0.9 + Math.random() * 0.22 : 1);
  const viral = options.viral ?? false;
  const quality = RARITY_Q[shoot.rarity] * freshness * synergy * hypeFactor * derived.quality * luck;
  const isFree = input.price === 0;
  const elasticity = isFree ? 1 : Math.pow(9 / input.price, 0.58);
  const buyers = isFree
    ? 0
    : Math.round(state.fans * BASE_CONVERSION * derived.conversion * quality * elasticity);
  const tips = isFree
    ? Math.round(state.fans * FREE_AD_RATE * quality * (noisy ? 0.8 + Math.random() * 0.5 : 1))
    : Math.round(
        buyers * input.price * derived.tipRate * (noisy ? 0.7 + Math.random() * 0.7 : 1),
      );
  const gross = buyers * input.price + tips;
  const revenue = Math.round(gross * derived.revenue * (viral ? 2.4 : 1) * NET_RATE);
  const fansGained = Math.round(
    (400 + Math.pow(state.fans, 0.45) * 2.2) *
      quality *
      derived.fans *
      fanFactorForPrice(input.price) *
      (viral ? 2.6 : 1),
  );
  return { quality, buyers, tips, revenue, fansGained };
}

export function estimatePost(
  state: GameState,
  input: PostInput,
  derived: Derived = deriveStats(state),
): { buyers: number; revenue: number; fans: number } {
  const quote = quotePost(state, input, derived, { luck: 1, viral: false, noisy: false });
  return {
    buyers: quote.buyers,
    revenue: quote.revenue,
    fans: quote.fansGained,
  };
}

export function applyAchievements(state: GameState): {
  state: GameState;
  unlocked: Achievement[];
} {
  const unlocked: Achievement[] = [];
  const owned = new Set(state.achievements);
  let cash = state.cash;
  for (const achievement of ACHIEVEMENTS) {
    if (!owned.has(achievement.id) && achievement.test(state)) {
      owned.add(achievement.id);
      cash += achievement.reward;
      unlocked.push(achievement);
    }
  }
  if (unlocked.length === 0) return { state, unlocked };
  const rewardTotal = unlocked.reduce((sum, achievement) => sum + achievement.reward, 0);
  return {
    state: {
      ...state,
      cash,
      lifetimeRevenue: state.lifetimeRevenue + rewardTotal,
      monthBonusRevenue: (state.monthBonusRevenue ?? 0) + rewardTotal,
      achievements: [...owned],
    },
    unlocked,
  };
}

function buildMessage(state: GameState, revenue: number): FanMessage | null {
  const used = new Set(state.messages.map((message) => message.from));
  const available = DM_SENDERS.filter((candidate) => !used.has(candidate.from));
  if (available.length === 0) return null;
  const sender = pick(available);
  const tipOptions = [0, 0, 25, 50, 100, 250, 500, Math.round(revenue * 0.08)];
  const tip = Math.max(0, Math.round(pick(tipOptions)));
  return {
    id: uid("dm"),
    from: sender.from,
    handle: sender.from,
    color: sender.color,
    text: pick(DM_LINES),
    tip,
    day: state.day,
    read: false,
    replies: [],
  };
}

export function resolvePost(
  state: GameState,
  input: PostInput,
): { next: GameState; outcome: PostOutcome } {
  const derived = deriveStats(state);
  const shoot = SHOOT_BY_ID[input.shootId] ?? SHOOTS[0];
  const uses = state.shootUses[shoot.id] ?? 0;
  const isFree = input.price === 0;
  const viral = Math.random() < Math.min(0.3, 0.02 + state.hype / 480);
  const { quality, buyers, tips, revenue, fansGained } = quotePost(state, input, derived, { viral });
  const likes = Math.round(
    isFree ? state.fans * 0.03 * quality : buyers * (2.1 + Math.random()) + 40,
  );

  const post: Post = {
    id: uid("post"),
    shootId: shoot.id,
    caption: input.caption.trim() || "no caption.",
    vibe: input.vibe,
    price: input.price,
    likes,
    buyers,
    revenue,
    tips,
    fansGained,
    viral,
    day: state.day,
    unlocked: true,
  };

  let cash = state.cash + revenue;
  let bonus = 0;
  let fans = state.fans + fansGained;
  let hype = Math.min(100, state.hype + derived.hypePerPost + (viral ? 4 : 0));
  let event: PostOutcome["event"] = null;

  if (Math.random() < 0.15) {
    const def = pick(EVENTS);
    const cashDelta = Math.round(revenue * def.cashMult);
    const fanDelta = Math.round(fans * def.fanPct);
    cash = Math.max(0, cash + cashDelta);
    bonus += cashDelta;
    fans = Math.max(1000, fans + fanDelta);
    hype = Math.max(0, Math.min(100, hype + def.hype));
    event = {
      title: def.title,
      text: def.text,
      cash: cashDelta,
      fans: fanDelta,
      hype: def.hype,
    };
  }

  let xpGain = Math.round(40 + Math.sqrt(revenue) / 2 + (viral ? 30 : 0));
  let level = state.level;
  let xp = state.xp + xpGain;
  let levelsGained = 0;
  let levelCash = 0;
  while (level < 30 && xp >= xpForLevel(level)) {
    xp -= xpForLevel(level);
    level += 1;
    levelsGained += 1;
    levelCash += level * 400;
  }
  if (level >= 30) xp = Math.min(xp, xpForLevel(30) - 1);
  cash += levelCash;
  bonus += levelCash;

  let dm: FanMessage | null = null;
  if (Math.random() < 0.45) {
    dm = buildMessage(state, revenue);
    if (dm) {
      cash += dm.tip;
      bonus += dm.tip;
    }
  }

  const unlockeds: Upgrade[] = [];
  if (levelsGained > 0) {
    for (const upgrade of UPGRADES) {
      if (upgrade.unlockLevel > state.level && upgrade.unlockLevel <= level) {
        unlockeds.push(upgrade);
      }
    }
  }

  const nextState: GameState = {
    ...state,
    cash,
    fans,
    hype,
    xp,
    level,
    energy: Math.max(0, state.energy - 1),
    posts: [post, ...state.posts],
    messages: dm ? [dm, ...state.messages].slice(0, 40) : state.messages,
    shootUses: { ...state.shootUses, [shoot.id]: uses + 1 },
    lifetimeRevenue: state.lifetimeRevenue + revenue + bonus,
    monthRevenue: state.monthRevenue + revenue,
    monthBonusRevenue: (state.monthBonusRevenue ?? 0) + bonus,
    totalPosts: state.totalPosts + 1,
    bestPost: Math.max(state.bestPost, revenue),
    viralCount: state.viralCount + (viral ? 1 : 0),
    started: true,
  };

  const withAchievements = applyAchievements(nextState);

  return {
    next: withAchievements.state,
    outcome: {
      post,
      revenue,
      buyers,
      fansGained,
      likes,
      xpGain,
      levelsGained,
      newLevel: level,
      levelCash,
      viral,
      event,
      achievements: withAchievements.unlocked,
      unlockedUpgrades: unlockeds,
      dm,
    },
  };
}

export function purchaseUpgrade(state: GameState, id: string): PurchaseResult {
  const upgrade = UPGRADE_BY_ID[id];
  if (!upgrade) return { next: state, ok: false, message: "Unknown upgrade." };
  const level = state.upgrades[id] ?? 0;
  if (state.level < upgrade.unlockLevel) {
    return { next: state, ok: false, message: `Unlocks at level ${upgrade.unlockLevel}.` };
  }
  if (level >= upgrade.maxLevel) {
    return { next: state, ok: false, message: "Already maxed out." };
  }
  const cost = upgradeCost(upgrade, level);
  if (state.cash < cost) {
    return { next: state, ok: false, message: "Not enough balance. Post something." };
  }

  let next: GameState = {
    ...state,
    cash: state.cash - cost,
    upgrades: { ...state.upgrades, [id]: level + 1 },
  };

  let newShoot: Shoot | undefined;
  if (id === "bookshoot") {
    const owned = new Set(next.ownedShootIds);
    const nextShootId = SHOOT_ORDER.find((shootId) => !owned.has(shootId));
    if (nextShootId) {
      next = { ...next, ownedShootIds: [...next.ownedShootIds, nextShootId] };
      newShoot = SHOOT_BY_ID[nextShootId];
    }
  }

  const withAchievements = applyAchievements(next);
  return {
    next: withAchievements.state,
    ok: true,
    message: `${upgrade.name} upgraded to level ${level + 1}.`,
    newShoot,
    achievements: withAchievements.unlocked,
  };
}

export function projectedSubs(state: GameState, derived: Derived): number {
  // Subscribers are settled from fans, price and the Manager upgrade, so a price
  // switch cannot farm a windfall: only the current price counts.
  return Math.max(
    0,
    Math.round(state.fans * BASE_SUB_RATE * derived.subs * Math.pow(10 / state.subPrice, 0.9)),
  );
}

/** What today's subscriber payout is worth after the platform's 20% cut. */
export function todaySubPayout(state: GameState, derived: Derived): number {
  return Math.round((projectedSubs(state, derived) * state.subPrice * NET_RATE) / 30);
}

export function projectedOvernight(state: GameState, derived: Derived): number {
  return todaySubPayout(state, derived) + derived.cashPerDay;
}

/** The month Ava's account had already banked before the player took over. */
export function inheritedMonth(state: GameState): number {
  return state.day <= 30 ? BASE_ACCOUNT.monthEarnings : 0;
}

/** One month-to-date figure for the profile, insights and wallet. */
export function monthToDate(state: GameState): number {
  return (
    inheritedMonth(state) +
    state.monthRevenue +
    state.monthSubsRevenue +
    (state.monthPassiveRevenue ?? 0) +
    (state.monthBonusRevenue ?? 0)
  );
}

export function endDay(state: GameState): { next: GameState; report: DayReport } {
  const derived = deriveStats(state);
  const subs = projectedSubs(state, derived);
  const subIncome = todaySubPayout(state, derived);
  const passive = derived.cashPerDay;
  const fanGrowth = Math.round(state.fans * derived.fansPerDay);
  const nextDay = state.day + 1;
  const monthJustFlipped = nextDay % 30 === 1;

  let next: GameState = {
    ...state,
    day: nextDay,
    energy: derived.maxEnergy,
    subs,
    cash: state.cash + subIncome + passive,
    lifetimeRevenue: state.lifetimeRevenue + subIncome + passive,
    fans: Math.max(1000, state.fans + fanGrowth),
    hype: Math.max(0, Math.round(state.hype * 0.7)),
    shootUses: {},
    monthRevenue: monthJustFlipped ? 0 : state.monthRevenue,
    monthSubsRevenue: monthJustFlipped ? subIncome : state.monthSubsRevenue + subIncome,
    monthPassiveRevenue: monthJustFlipped
      ? passive
      : (state.monthPassiveRevenue ?? 0) + passive,
    monthBonusRevenue: monthJustFlipped ? 0 : (state.monthBonusRevenue ?? 0),
  };

  const withAchievements = applyAchievements(next);
  next = withAchievements.state;

  return {
    next,
    report: {
      subIncome,
      passive,
      fanGrowth,
      subs,
      achievements: withAchievements.unlocked,
      day: nextDay,
    },
  };
}

export function isPostLocked(post: Post): boolean {
  return post.price > 0 && !post.unlocked;
}

export function nextBookableShoot(state: GameState): Shoot | null {
  const owned = new Set(state.ownedShootIds);
  const id = SHOOT_ORDER.find((shootId) => !owned.has(shootId));
  return id ? SHOOT_BY_ID[id] : null;
}

export function countAffordableUpgrades(state: GameState): number {
  return UPGRADES.filter((upgrade) => {
    const level = state.upgrades[upgrade.id] ?? 0;
    return (
      state.level >= upgrade.unlockLevel &&
      level < upgrade.maxLevel &&
      state.cash >= upgradeCost(upgrade, level)
    );
  }).length;
}
