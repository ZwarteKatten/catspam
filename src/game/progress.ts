import type { Achievement, GameState } from "../types";
import { MAX_LEVELS } from "../data/upgrades";

export function achievementProgress(
  achievement: Achievement,
  state: GameState,
): { current: number; target: number; done: boolean } {
  const map: Record<string, [number, number]> = {
    "first-post": [Math.min(state.totalPosts, 1), 1],
    "going-viral": [Math.min(state.viralCount, 1), 1],
    "content-machine": [state.totalPosts, 50],
    "maxed-out": [
      Object.entries(state.upgrades).filter(
        ([id, lvl]) => lvl >= (MAX_LEVELS[id] ?? Number.POSITIVE_INFINITY),
      ).length,
      1,
    ],
    "whale-watch": [state.subs, 50000],
    "full-roster": [state.ownedShootIds.length, 12],
    "six-figures": [state.cash, 100000],
    millionaire: [state.cash, 1000000],
    "two-million": [state.fans, 2000000],
    "top-creator": [state.level, 12],
    "out-earned": [state.lifetimeRevenue, 4_208_911],
  };
  const [current, target] = map[achievement.id] ?? [0, 1];
  return {
    current,
    target,
    done: state.achievements.includes(achievement.id),
  };
}
