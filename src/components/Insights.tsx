import { useState } from "react";
import { ACHIEVEMENTS } from "../data/achievements";
import { BASE_ACCOUNT } from "../data/profile";
import { achievementProgress } from "../game/progress";
import { inheritedMonth, monthToDate } from "../game/engine";
import { formatExactMoney, formatNumber, formatPrice } from "../lib/format";
import type { GameState } from "../types";
import { CheckIcon } from "./Icons";

interface InsightsProps {
  state: GameState;
  onReset: () => void;
}

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) {
    return (
      <div className="sparkline-empty">
        {values.length === 0
          ? "Publish a few posts to see your earnings trend."
          : "One post so far — one more and you'll see the trend."}
      </div>
    );
  }
  const max = Math.max(...values, 1);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 300;
      const y = 84 - (value / max) * 72;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg className="sparkline" viewBox="0 0 300 90" role="img" aria-label="Recent post earnings">
      <polyline points={points} fill="none" stroke="#00aff0" strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points={`0,90 ${points} 300,90`} fill="rgba(0,175,240,0.08)" stroke="none" />
    </svg>
  );
}

export function Insights({ state, onReset }: InsightsProps) {
  const [confirming, setConfirming] = useState(false);
  const lifetime = BASE_ACCOUNT.careerEarnings + state.lifetimeRevenue;
  const month = monthToDate(state);
  const inherited = inheritedMonth(state);
  const bestPost = Math.max(state.bestPost, ...state.posts.map((post) => post.revenue));
  const viralCount = Math.max(
    state.viralCount,
    state.posts.filter((post) => post.viral).length,
  );
  const recent = state.posts
    .filter((post) => !post.seed)
    .slice(0, 8)
    .map((post) => post.revenue)
    .reverse();

  return (
    <div className="insights-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Insights</span>
          <h1>How the page is doing</h1>
          <p>The numbers behind the feed. No vanity metrics — just money and reach.</p>
        </div>
        <button className="btn btn-soft btn-sm" onClick={() => setConfirming(true)}>
          Reset progress
        </button>
      </header>

      <div className="kpi-grid">
        <div className="kpi-card is-primary">
          <span>Lifetime earnings</span>
          <strong>{formatExactMoney(lifetime)}</strong>
          <small>+{formatExactMoney(state.lifetimeRevenue)} since you took over</small>
        </div>
        <div className="kpi-card">
          <span>This month</span>
          <strong>{formatExactMoney(month)}</strong>
          <small>
            {formatExactMoney(inherited)} inherited · +
            {formatExactMoney(
              state.monthRevenue +
                state.monthSubsRevenue +
                (state.monthPassiveRevenue ?? 0) +
                (state.monthBonusRevenue ?? 0),
            )}{" "}
            since you took over
          </small>
        </div>
        <div className="kpi-card">
          <span>Subscribers</span>
          <strong>{formatNumber(state.subs)}</strong>
          <small>{formatPrice(state.subPrice)} per month</small>
        </div>
        <div className="kpi-card">
          <span>Fans</span>
          <strong>{formatNumber(state.fans)}</strong>
          <small>{formatNumber(state.totalPosts)} posts published by you</small>
        </div>
      </div>

      <section className="panel">
        <header className="panel-head">
          <h2>Recent post earnings</h2>
          <span>{recent.length === 1 ? "Last post" : `Last ${recent.length} posts`}</span>
        </header>
        <Sparkline values={recent} />
      </section>

      <section className="panel">
        <header className="panel-head">
          <h2>Page stats</h2>
          <span>Day {state.day}</span>
        </header>
        <div className="stat-grid">
          <div>
            <span>Posts</span>
            <strong>{formatNumber(BASE_ACCOUNT.posts + state.posts.length)}</strong>
          </div>
          <div>
            <span>Best post</span>
            <strong>{formatExactMoney(bestPost)}</strong>
          </div>
          <div>
            <span>Viral posts</span>
            <strong>{viralCount}</strong>
          </div>
          <div>
            <span>Creator level</span>
            <strong>{state.level}</strong>
          </div>
          <div>
            <span>Sets owned</span>
            <strong>{state.ownedShootIds.length}/12</strong>
          </div>
          <div>
            <span>Hype</span>
            <strong>{Math.round(state.hype)}%</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <header className="panel-head">
          <h2>Achievements</h2>
          <span>
            {state.achievements.length}/{ACHIEVEMENTS.length} unlocked
          </span>
        </header>
        <ul className="achievement-list">
          {ACHIEVEMENTS.map((achievement) => {
            const progress = achievementProgress(achievement, state);
            const percent = Math.min(100, Math.round((progress.current / progress.target) * 100));
            return (
              <li
                key={achievement.id}
                className={`achievement ${progress.done ? "is-done" : ""}`}
              >
                <span className="achievement-emoji" aria-hidden="true">
                  {achievement.emoji}
                </span>
                <div className="achievement-copy">
                  <div>
                    <strong>{achievement.name}</strong>
                    <span className="achievement-reward">
                      {progress.done ? (
                        <>
                          <CheckIcon size={13} /> +{formatExactMoney(achievement.reward)}
                        </>
                      ) : (
                        `+${formatExactMoney(achievement.reward)}`
                      )}
                    </span>
                  </div>
                  <p>{achievement.blurb}</p>
                  {!progress.done ? (
                    <div className="achievement-bar">
                      <span style={{ width: `${percent}%` }} />
                      <small>
                        {formatNumber(Math.min(progress.current, progress.target))} /{" "}
                        {formatNumber(progress.target)}
                      </small>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {confirming ? (
        <section className="reset-card">
          <div>
            <strong>Reset the whole page?</strong>
            <p>
              Balance, posts, subscribers and achievements go back to day one. This cannot be undone.
            </p>
          </div>
          <div className="reset-actions">
            <button className="btn btn-soft btn-sm" onClick={() => setConfirming(false)}>
              Keep playing
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                onReset();
                setConfirming(false);
              }}
            >
              Reset everything
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
