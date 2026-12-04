import { BASE_ACCOUNT } from "../data/profile";
import { inheritedMonth, monthToDate, projectedOvernight, projectedSubs } from "../game/engine";
import { formatExactMoney, formatNumber, timeAgo } from "../lib/format";
import type { Derived, GameState } from "../types";
import { DollarIcon, WalletIcon } from "./Icons";

interface WalletProps {
  state: GameState;
  derived: Derived;
  onEndDay: () => void;
  onCompose: () => void;
}

export function Wallet({ state, derived, onEndDay, onCompose }: WalletProps) {
  const payout = projectedOvernight(state, derived);
  const monthSubs = state.monthSubsRevenue;
  const monthPosts = state.monthRevenue;
  const monthPassive = state.monthPassiveRevenue ?? 0;
  const monthBonus = state.monthBonusRevenue ?? 0;
  const inherited = inheritedMonth(state);
  const totalMonth = monthToDate(state);
  const total = BASE_ACCOUNT.careerEarnings + state.lifetimeRevenue;

  const rows = [
    ...state.posts
      .filter((post) => post.revenue > 0)
      .slice(0, 6)
      .map((post) => ({
        id: post.id,
        label: post.caption,
        kind: "Post unlock",
        amount: post.revenue,
        day: post.day,
      })),
    ...state.messages
      .filter((message) => message.tip > 0)
      .slice(0, 4)
      .map((message) => ({
        id: message.id,
        label: `Tip from @${message.handle}`,
        kind: "Tip",
        amount: message.tip,
        day: message.day,
      })),
  ]
    .sort((a, b) => b.day - a.day)
    .slice(0, 10);

  return (
    <div className="wallet-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Wallet</span>
          <h1>Your money</h1>
          <p>Subscriptions and unlocks land here. OnlyYours takes 20%.</p>
        </div>
        <button className="btn btn-soft btn-sm" onClick={onCompose}>
          New post
        </button>
      </header>

      <section className="balance-card">
        <div className="balance-main">
          <span className="balance-label">Available balance</span>
          <strong className="balance-value">{formatExactMoney(state.cash)}</strong>
          <span className="balance-sub">
            Next payout <strong>{formatExactMoney(payout)}</strong> ·{" "}
            {formatNumber(projectedSubs(state, derived))} subscribers
          </span>
          <div className="balance-actions">
            <button
              className="btn btn-primary"
              onClick={onEndDay}
              disabled={state.energy > 0}
            >
              Collect payout
            </button>
            <span className="balance-note">
              {state.energy > 0
                ? `${state.energy} upload${state.energy === 1 ? "" : "s"} left before you can close the day`
                : "All uploads used — the day is ready to close"}
            </span>
          </div>
        </div>
        <div className="balance-side">
          <div>
            <span>Your subscriptions</span>
            <strong>{formatExactMoney(monthSubs)}</strong>
          </div>
          <div>
            <span>Your post unlocks</span>
            <strong>{formatExactMoney(monthPosts)}</strong>
          </div>
          <div>
            <span>Month to date</span>
            <strong>{formatExactMoney(totalMonth)}</strong>
          </div>
          <div>
            <span>Lifetime earnings</span>
            <strong>{formatExactMoney(total)}</strong>
          </div>
        </div>
      </section>

      <div className="wallet-grid">
        <section className="panel">
          <header className="panel-head">
            <h2>Payout method</h2>
            <span className="chip chip-blue">Daily</span>
          </header>
          <div className="payout-method">
            <span className="payout-icon">
              <WalletIcon size={20} />
            </span>
            <div>
              <strong>Visa ending 4242</strong>
              <span>Payouts run once a day after you collect.</span>
            </div>
          </div>
          <p className="fine-print">
            This is a game. No real card, bank or payment is involved.
          </p>
        </section>

        <section className="panel">
          <header className="panel-head">
            <h2>This month</h2>
            <span>Day {state.day}</span>
          </header>
          <div className="wallet-breakdown">
            <div>
              <span>Your subscription income</span>
              <strong>{formatExactMoney(monthSubs)}</strong>
            </div>
            <div>
              <span>Your post unlocks</span>
              <strong>{formatExactMoney(monthPosts)}</strong>
            </div>
            <div>
              <span>Your passive income</span>
              <strong>{formatExactMoney(monthPassive)}</strong>
            </div>
            <div>
              <span>Tips &amp; bonuses</span>
              <strong>{formatExactMoney(monthBonus)}</strong>
            </div>
            <div>
              <span>Inherited from Ava</span>
              <strong>{formatExactMoney(inherited)}</strong>
            </div>
            <div>
              <span>Month to date</span>
              <strong>{formatExactMoney(totalMonth)}</strong>
            </div>
            <div>
              <span>Platform fee</span>
              <strong className="is-muted">20%</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="panel">
        <header className="panel-head">
          <h2>Recent transactions</h2>
          <span>{rows.length} shown</span>
        </header>
        {rows.length === 0 ? (
          <p className="empty-line">Nothing yet. Post a set or open a DM to get the money moving.</p>
        ) : (
          <ul className="transaction-list">
            {rows.map((row) => (
              <li key={`${row.kind}-${row.id}`}>
                <span className="transaction-icon">
                  <DollarIcon size={18} />
                </span>
                <div className="transaction-copy">
                  <strong>{row.label}</strong>
                  <span>
                    {row.kind} · {timeAgo(row.day, state.day)}
                  </span>
                </div>
                <strong className="transaction-amount">+{formatExactMoney(row.amount)}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
