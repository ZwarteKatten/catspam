import type { GameState } from "../types";
import { SAVE_VERSION, createInitialState } from "./engine";

const SAVE_KEY = "onlyyours.save.v1";
const AGE_KEY = "onlyyours.age.v1";

export function loadGame(): GameState {
  const base = createInitialState();
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || parsed.version !== SAVE_VERSION) return base;
    return {
      ...base,
      ...parsed,
      posts: Array.isArray(parsed.posts) ? parsed.posts : base.posts,
      messages: Array.isArray(parsed.messages)
        ? parsed.messages.map((message) => ({ ...message, replies: message.replies ?? [] }))
        : base.messages,
      upgrades: parsed.upgrades ?? {},
      shootUses: parsed.shootUses ?? {},
      ownedShootIds: parsed.ownedShootIds ?? base.ownedShootIds,
      achievements: parsed.achievements ?? [],
    };
  } catch {
    return base;
  }
}

export function saveGame(state: GameState): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable in private mode; the game still runs in memory.
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}

export function hasAgeVerification(): boolean {
  try {
    return window.localStorage.getItem(AGE_KEY) === "yes";
  } catch {
    return false;
  }
}

export function rememberAgeVerification(): void {
  try {
    window.localStorage.setItem(AGE_KEY, "yes");
  } catch {
    // ignore
  }
}
