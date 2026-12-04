import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Achievement, GameState, PostOutcome, Toast } from "../types";
import { formatExactMoney, formatNumber } from "../lib/format";
import {
  applyAchievements,
  createInitialState,
  deriveStats,
  endDay as runEndDay,
  projectedSubs,
  purchaseUpgrade,
  resolvePost,
  type PostInput,
} from "./engine";
import { clearSave, loadGame, saveGame } from "./storage";

let toastCounter = 0;

export function useGame() {
  const [state, setState] = useState<GameState>(() => loadGame());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const stateRef = useRef(state);
  const timers = useRef<Set<number>>(new Set());

  stateRef.current = state;

  useEffect(() => {
    saveGame(state);
  }, [state]);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback((toast: Omit<Toast, "id">) => {
    toastCounter += 1;
    const id = `toast-${toastCounter}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    const timer = window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
      timers.current.delete(timer);
    }, 7000);
    timers.current.add(timer);
  }, []);

  const notifyAchievements = useCallback(
    (achievements: Achievement[]) => {
      for (const achievement of achievements) {
        notify({
          kind: "achievement",
          emoji: achievement.emoji,
          title: `Achievement: ${achievement.name}`,
          body: `${achievement.blurb} +${formatExactMoney(achievement.reward)}`,
        });
      }
    },
    [notify],
  );

  const commit = useCallback((next: GameState) => {
    // Settle subscribers from fans/price on every mutation so every screen and
    // the achievement progress agree on one number.
    const settled: GameState = { ...next };
    settled.subs = projectedSubs(settled, deriveStats(settled));
    stateRef.current = settled;
    setState(settled);
  }, []);

  const derived = useMemo(() => deriveStats(state), [state]);

  const pushOutcomeToasts = useCallback(
    (outcome: PostOutcome) => {
      notify({
        kind: "post",
        emoji: outcome.viral ? "🚀" : "📸",
        title: outcome.viral
          ? `VIRAL · ${formatExactMoney(outcome.revenue)}`
          : `Post published · ${formatExactMoney(outcome.revenue)}`,
        body: `${formatNumber(outcome.buyers)} buyers · +${formatNumber(
          outcome.fansGained,
        )} fans · +${outcome.xpGain} XP`,
      });

      if (outcome.event) {
        notify({
          kind: "event",
          emoji: "📣",
          title: outcome.event.title,
          body: outcome.event.text,
        });
      }

      if (outcome.levelsGained > 0) {
        notify({
          kind: "level",
          emoji: "⭐",
          title: `Level ${outcome.newLevel}`,
          body: `Level bonus ${formatExactMoney(outcome.levelCash)} · ${
            outcome.unlockedUpgrades.length > 0
              ? `New in Studio: ${outcome.unlockedUpgrades.map((upgrade) => upgrade.name).join(", ")}`
              : "Keep posting to unlock more of the studio."
          }`,
        });
      }

      notifyAchievements(outcome.achievements);

      if (outcome.dm) {
        notify({
          kind: "info",
          emoji: "💌",
          title: `New message from ${outcome.dm.from}`,
          body:
            outcome.dm.tip > 0
              ? `${outcome.dm.text} · tipped ${formatExactMoney(outcome.dm.tip)}`
              : outcome.dm.text,
        });
      }
    },
    [notify, notifyAchievements],
  );

  const createPost = useCallback(
    (input: PostInput): PostOutcome => {
      const result = resolvePost(stateRef.current, input);
      commit(result.next);
      pushOutcomeToasts(result.outcome);
      return result.outcome;
    },
    [commit, pushOutcomeToasts],
  );

  const buy = useCallback(
    (id: string) => {
      const result = purchaseUpgrade(stateRef.current, id);
      if (!result.ok) {
        notify({ kind: "info", emoji: "🚫", title: "Not this time", body: result.message });
        return result;
      }
      commit(result.next);
      notify({
        kind: "info",
        emoji: "✅",
        title: result.message,
        body: result.newShoot
          ? `New set unlocked: ${result.newShoot.name}. It is waiting in the composer.`
          : "It is live on your page.",
      });
      notifyAchievements(result.achievements ?? []);
      return result;
    },
    [commit, notify, notifyAchievements],
  );

  const advanceDay = useCallback(() => {
    const result = runEndDay(stateRef.current);
    commit(result.next);
    notify({
      kind: "day",
      emoji: "🌙",
      title: `Day ${result.report.day} · ${formatExactMoney(
        result.report.subIncome + result.report.passive,
      )} collected`,
      body: `${formatExactMoney(result.report.subIncome)} subscriptions · ${formatExactMoney(
        result.report.passive,
      )} passive${result.report.fanGrowth > 0 ? ` · +${formatNumber(result.report.fanGrowth)} fans` : ""}`,
    });
    notifyAchievements(result.report.achievements);
    return result.report;
  }, [commit, notify, notifyAchievements]);

  const setSubPrice = useCallback(
    (price: number) => {
      const priced = { ...stateRef.current, subPrice: price };
      priced.subs = projectedSubs(priced, deriveStats(priced));
      const result = applyAchievements(priced);
      commit(result.state);
      notifyAchievements(result.unlocked);
    },
    [commit, notifyAchievements],
  );

  const markMessagesRead = useCallback(
    (id?: string) => {
      const current = stateRef.current;
      const targets = id
        ? current.messages.filter((message) => message.id === id)
        : current.messages;
      if (targets.every((message) => message.read)) return;
      commit({
        ...current,
        messages: current.messages.map((message) =>
          !id || message.id === id ? { ...message, read: true } : message,
        ),
      });
    },
    [commit],
  );

  const reply = useCallback(
    (id: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const current = stateRef.current;
      commit({
        ...current,
        messages: current.messages.map((message) =>
          message.id === id
            ? { ...message, read: true, replies: [...message.replies, trimmed] }
            : message,
        ),
      });
    },
    [commit],
  );

  const dismissIntro = useCallback(() => {
    commit({ ...stateRef.current, started: true });
  }, [commit]);

  const reset = useCallback(() => {
    clearSave();
    setToasts([]);
    commit(createInitialState());
  }, [commit]);

  const unread = state.messages.filter((message) => !message.read).length;

  return {
    state,
    derived,
    toasts,
    unread,
    notify,
    dismissToast,
    createPost,
    buy,
    advanceDay,
    setSubPrice,
    markMessagesRead,
    reply,
    dismissIntro,
    reset,
  };
}
