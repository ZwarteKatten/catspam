import { CREATORS } from "../data/profile";
import {
  SUB_PRICES,
  monthToDate,
  projectedOvernight,
  projectedSubs,
  todaySubPayout,
} from "../game/engine";
import { formatExactMoney, formatNumber, formatPrice } from "../lib/format";
import type { Derived, GameState } from "../types";
import { InitialsAvatar } from "./Brand";

interface RailProps {
  state: GameState;
  derived: Derived;
  onEndDay: () => void;
  onCompose: () => void;
  onSubPrice: (price: number) => void;
  onOpenCreator: (handle: string) => void;
}

export function Rail({ state, derived, onEndDay, onCompose, onSubPrice, onOpenCreator }: RailProps) {
  const nextSubs = projectedSubs(state, derived);
  const dailySubs = todaySubPayout(state, derived);
  const payout = projectedOvernight(state, derived);
  const leaders = [
    ...CREATORS,
    {
      name: "Ava Voss",
      handle: "avavoss",
      fans: state.fans,
      monthly: monthToDate(state),
      color: "#00aff0",
      isYou: true as const,
    },
  ].sort((a, b) => b.monthly - a.monthly);
  const rank = leaders.findIndex((creator) => "isYou" in creator) + 1;

  return (
    <aside className="rail">
      <section className="rail-card rail-today">
        <header className="rail-head">
          <h2>Today</h2>
          <span className="rail-chip">Day {state.day}</span>
        </header>
        <div className="payout-block">
          <span>Next payout</span>
          <strong>{formatExactMoney(payout)}</strong>
          <small>after the 20% platform fee</small>
        </div>
        <div className="rail-row">
          <span>Uploads left</span>
          <strong>
            {state.energy}/{derived.maxEnergy}
          </strong>
        </div>
        <div className="rail-row">
          <span>Subscribers</span>
          <strong>{formatNumber(nextSubs)}</strong>
        </div>
        <div className="rail-row">
          <span>Subscription income</span>
          <strong>{formatExactMoney(dailySubs)}/day</strong>
        </div>
        <button className="btn btn-primary btn-block" onClick={onEndDay} disabled={state.energy > 0}>
          Collect payout
        </button>
        {state.energy > 0 ? (
          <p className="rail-hint">
            Post your remaining {state.energy} {state.energy === 1 ? "upload" : "uploads"} first —{" "}
            <button className="link-btn" onClick={onCompose}>
              open composer
            </button>
          </p>
        ) : (
          <p className="rail-hint">All uploads used. Collect to reset the day.</p>
        )}
      </section>

      <section className="rail-card">
        <header className="rail-head">
          <h2>Subscription</h2>
          <span className="rail-chip">{formatPrice(state.subPrice)}/mo</span>
        </header>
        <p className="rail-copy">What fans pay monthly. You keep 80%.</p>
        <div className="sub-price-grid">
          {SUB_PRICES.map((price) => (
            <button
              key={price}
              className={`sub-price ${Math.abs(price - state.subPrice) < 0.01 ? "is-active" : ""}`}
              onClick={() => onSubPrice(price)}
            >
              {formatPrice(price)}
            </button>
          ))}
        </div>
        <p className="rail-hint">
          {formatNumber(nextSubs)} subscribers · {formatExactMoney(dailySubs)} a day
        </p>
      </section>

      <section className="rail-card">
        <header className="rail-head">
          <h2>Suggested for you</h2>
          <span className="rail-chip">You are #{rank}</span>
        </header>
        <p className="rail-copy">Ranked by this month's earnings.</p>
        <ol className="leaderboard">
          {leaders.map((creator, index) => (
            <li key={creator.handle} className={"isYou" in creator ? "is-you" : ""}>
              <span className="lb-rank">{index + 1}</span>
              <InitialsAvatar name={creator.name} color={creator.color} size={34} />
              <span className="lb-who">
                <strong>{creator.name}</strong>
                <span>{formatNumber(creator.fans)} fans</span>
              </span>
              <button
                className="lb-money"
                onClick={() => onOpenCreator(creator.handle)}
                aria-label={`Open ${creator.name}`}
              >
                {formatExactMoney(creator.monthly)}
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="rail-card rail-notes">
        <h2>Creator notes</h2>
        <ul>
          <li>Free posts grow fans fastest. Paid posts pay the bills.</li>
          <li>Match the caption to the set's mood for +22% quality.</li>
          <li>Reusing a set in one day goes stale. Sets refresh overnight.</li>
          <li>Collect the daily payout to reset uploads and freshness.</li>
        </ul>
        <button className="link-btn" onClick={onCompose}>
          Open the composer →
        </button>
      </section>
    </aside>
  );
}
