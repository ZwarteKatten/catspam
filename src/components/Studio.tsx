import { useState } from "react";
import {
  CATEGORY_META,
  UPGRADES,
  describeEffects,
  upgradeCost,
} from "../data/upgrades";
import { nextBookableShoot, xpForLevel } from "../game/engine";
import { formatExactMoney, formatNumber } from "../lib/format";
import type { Derived, GameState, UpgradeCategory } from "../types";
import { PlusIcon } from "./Icons";

type Filter = "all" | UpgradeCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "studio", label: "Studio" },
  { id: "content", label: "Content" },
  { id: "business", label: "Business" },
  { id: "hype", label: "Marketing" },
];

interface StudioProps {
  state: GameState;
  derived: Derived;
  onBuy: (id: string) => void;
  onCompose: () => void;
}

export function Studio({ state, derived, onBuy, onCompose }: StudioProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = UPGRADES.filter(
    (upgrade) => filter === "all" || upgrade.category === filter,
  );
  const nextShoot = nextBookableShoot(state);
  const xpNeeded = xpForLevel(state.level);
  const xpPercent = Math.min(100, Math.round((state.xp / xpNeeded) * 100));

  return (
    <div className="studio-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Creator studio</span>
          <h1>Invest in the page</h1>
          <p>Every upgrade compounds. Buy what your content needs next.</p>
        </div>
        <div className="studio-head-actions">
          <div className="level-pill">
            <div className="level-pill-top">
              <strong>Level {state.level}</strong>
              <span>
                {formatNumber(state.xp)}/{formatNumber(xpNeeded)} XP
              </span>
            </div>
            <div className="xp-bar" aria-hidden="true">
              <span style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={onCompose}>
            <PlusIcon size={16} /> New post
          </button>
        </div>
      </header>

      <div className="studio-stats">
        <div>
          <span>Balance</span>
          <strong>{formatExactMoney(state.cash)}</strong>
        </div>
        <div>
          <span>Uploads / day</span>
          <strong>{derived.maxEnergy}</strong>
        </div>
        <div>
          <span>Content quality</span>
          <strong>{Math.round(derived.quality * 100)}%</strong>
        </div>
        <div>
          <span>Sets owned</span>
          <strong>{state.ownedShootIds.length}/12</strong>
        </div>
      </div>

      <div className="filter-chips" role="tablist" aria-label="Upgrade categories">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            className={`filter-chip ${filter === item.id ? "is-active" : ""}`}
            onClick={() => setFilter(item.id)}
            role="tab"
            aria-selected={filter === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="upgrade-grid">
        {list.map((upgrade) => {
          const level = state.upgrades[upgrade.id] ?? 0;
          const maxed = level >= upgrade.maxLevel;
          const locked = state.level < upgrade.unlockLevel;
          const cost = upgradeCost(upgrade, level);
          const effects = describeEffects(upgrade, level + 1);
          return (
            <article
              key={upgrade.id}
              className={`upgrade-card ${locked ? "is-locked" : ""} ${maxed ? "is-maxed" : ""}`}
            >
              <header className="upgrade-head">
                <span className="upgrade-emoji" aria-hidden="true">
                  {upgrade.emoji}
                </span>
                <div className="upgrade-title">
                  <strong>{upgrade.name}</strong>
                  <span>{CATEGORY_META[upgrade.category].label}</span>
                </div>
                <span className="upgrade-level">
                  Lv {level}/{upgrade.maxLevel}
                </span>
              </header>

              <p className="upgrade-blurb">{upgrade.blurb}</p>

              {upgrade.id === "bookshoot" && nextShoot ? (
                <div className="upgrade-preview">
                  <img src={nextShoot.src} alt={nextShoot.name} loading="lazy" />
                  <span>
                    Next set: <strong>{nextShoot.name}</strong>
                  </span>
                </div>
              ) : null}

              <ul className="upgrade-effects">
                {effects.map((effect) => (
                  <li key={effect}>{effect}</li>
                ))}
              </ul>
              {upgrade.maxLevel > 1 ? (
                <span className="per-level">Effect shown per level</span>
              ) : null}

              <footer className="upgrade-foot">
                <div className="upgrade-cost">
                  {maxed ? (
                    <strong className="is-complete">Maxed out</strong>
                  ) : locked ? (
                    <strong className="is-locked-label">Unlocks at level {upgrade.unlockLevel}</strong>
                  ) : (
                    <strong className={state.cash >= cost ? "is-affordable" : ""}>
                      {formatExactMoney(cost)}
                    </strong>
                  )}
                </div>
                <button
                  className={`btn btn-sm ${maxed ? "btn-soft" : "btn-primary"}`}
                  disabled={maxed || locked || state.cash < cost}
                  onClick={() => onBuy(upgrade.id)}
                >
                  {maxed ? "Maxed" : locked ? "Locked" : "Buy"}
                </button>
              </footer>
              <div className="upgrade-progress" aria-hidden="true">
                <span style={{ width: `${(level / upgrade.maxLevel) * 100}%` }} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
