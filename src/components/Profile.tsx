import { useState } from "react";
import { BASE_ACCOUNT } from "../data/profile";
import { SHOOT_BY_ID } from "../data/shoots";
import { monthToDate, projectedSubs } from "../game/engine";
import { formatExactMoney, formatNumber, formatPrice } from "../lib/format";
import type { Derived, GameState, Post } from "../types";
import { Avatar, VerifiedBadge } from "./Brand";
import { CloseIcon, SearchIcon, ShareIcon } from "./Icons";
import { PostCard } from "./PostCard";

type ProfileTab = "posts" | "media" | "about";

interface ProfileProps {
  state: GameState;
  derived: Derived;
  search: string;
  onSearch: (value: string) => void;
  onCompose: () => void;
  onOpenPost: (post: Post) => void;
  onShare: () => void;
  onMessage: () => void;
  onSubscribe: () => void;
  onDismissIntro: () => void;
}

export function Profile({
  state,
  derived,
  search,
  onSearch,
  onCompose,
  onOpenPost,
  onShare,
  onMessage,
  onSubscribe,
  onDismissIntro,
}: ProfileProps) {
  const [tab, setTab] = useState<ProfileTab>("posts");
  const nextSubs = projectedSubs(state, derived);
  const totalPosts = BASE_ACCOUNT.posts + state.posts.length;
  const photos = BASE_ACCOUNT.photos + state.posts.filter((post) => !post.seed).length;
  const likes =
    BASE_ACCOUNT.likes +
    state.posts.filter((post) => !post.seed).reduce((sum, post) => sum + post.likes, 0);
  const query = search.trim().toLowerCase();
  const visible = state.posts.filter((post) => {
    if (!query) return true;
    const shoot = SHOOT_BY_ID[post.shootId];
    return (
      post.caption.toLowerCase().includes(query) ||
      (shoot?.name.toLowerCase().includes(query) ?? false) ||
      (shoot?.vibe.toLowerCase().includes(query) ?? false)
    );
  });

  return (
    <div className="profile-page">
      <section className="profile-card">
        <div className="cover">
          <img src="/media/cover.jpg" alt="" />
          <span className="cover-18">18+</span>
        </div>
        <div className="profile-head">
          <div className="profile-avatar">
            <Avatar size={136} />
          </div>
          <div className="profile-actions">
            <button className="btn btn-soft btn-icon" onClick={onShare} aria-label="Share profile">
              <ShareIcon size={17} />
            </button>
            <button className="btn btn-soft" onClick={onMessage}>
              Message
            </button>
            <button className="btn btn-primary" onClick={onSubscribe}>
              Subscribe {formatPrice(state.subPrice)}/mo
            </button>
          </div>
          <h1 className="profile-name">
            {BASE_ACCOUNT.displayName}
            <VerifiedBadge size={19} />
            <span className="top-badge">Top {BASE_ACCOUNT.topPercent}</span>
          </h1>
          <p className="profile-meta">
            @{BASE_ACCOUNT.handle} · {BASE_ACCOUNT.location} · Joined {BASE_ACCOUNT.joined}
          </p>
          <p className="profile-bio">{BASE_ACCOUNT.bio}</p>
          <div className="profile-stats">
            <div>
              <strong>{formatNumber(totalPosts)}</strong>
              <span>Posts</span>
            </div>
            <div>
              <strong>{formatNumber(photos)}</strong>
              <span>Photos</span>
            </div>
            <div>
              <strong>{formatNumber(BASE_ACCOUNT.videos)}</strong>
              <span>Videos</span>
            </div>
            <div>
              <strong>{formatNumber(likes)}</strong>
              <span>Likes</span>
            </div>
            <div>
              <strong>{formatNumber(state.fans)}</strong>
              <span>Fans</span>
            </div>
            <div>
              <strong>{formatNumber(nextSubs)}</strong>
              <span>Subscribers</span>
            </div>
          </div>
        </div>
        <div className="profile-tabs" role="tablist" aria-label="Profile sections">
          {(["posts", "media", "about"] as ProfileTab[]).map((item) => (
            <button
              key={item}
              role="tab"
              aria-selected={tab === item}
              className={`profile-tab ${tab === item ? "is-active" : ""}`}
              onClick={() => setTab(item)}
            >
              {item === "posts" ? "Posts" : item === "media" ? "Media" : "About"}
            </button>
          ))}
        </div>
      </section>

      {!state.started ? (
        <section className="creator-banner">
          <div>
            <strong>Creator mode</strong>
            <span>
              You are viewing your public page. Post a set to start earning — the studio is in the
              menu.
            </span>
          </div>
          <div className="creator-banner-actions">
            <button className="btn btn-primary btn-sm" onClick={onCompose}>
              New post
            </button>
            <button className="icon-btn" onClick={onDismissIntro} aria-label="Dismiss">
              <CloseIcon size={16} />
            </button>
          </div>
        </section>
      ) : null}

      {tab !== "about" ? (
        <label className="profile-search">
          <SearchIcon size={17} />
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search posts and sets"
            aria-label="Search posts"
          />
        </label>
      ) : null}

      {tab === "about" ? (
        <section className="about-card">
          <h2>About {BASE_ACCOUNT.displayName}</h2>
          <p>{BASE_ACCOUNT.bio}</p>
          <p>
            New sets every week, DMs open for subscribers, and a monthly subscription you can cancel
            whenever you like. This is a fictional page: every post, fan and dollar is part of a
            browser game.
          </p>
          <div className="about-grid">
            <div>
              <span>Joined</span>
              <strong>{BASE_ACCOUNT.joined}</strong>
            </div>
            <div>
              <span>Location</span>
              <strong>{BASE_ACCOUNT.location}</strong>
            </div>
            <div>
              <span>Response time</span>
              <strong>Usually within an hour</strong>
            </div>
            <div>
              <span>Subscription</span>
              <strong>{formatPrice(state.subPrice)} per month</strong>
            </div>
          </div>
          <h3>What you get</h3>
          <ul className="perks">
            <li>New photo and video sets every week</li>
            <li>Subscriber-only messages and presale access</li>
            <li>One-time unlocks for premium sets</li>
            <li>20% off bundles and customs</li>
          </ul>
          <p className="fine-print">
            18+ only. Fictional creator, AI-generated imagery, no real payments.
          </p>
        </section>
      ) : (
        <section className="feed-block">
          <header className="feed-head">
            <div>
              <h2>{tab === "media" ? "Photos" : "Recent uploads"}</h2>
              <span>
                {visible.length} {tab === "media" ? "sets" : "shown"} ·{" "}
                {formatNumber(totalPosts)} total posts
              </span>
            </div>
            <span className="earnings-mini">
              {formatExactMoney(monthToDate(state))} this month
            </span>
          </header>
          {visible.length === 0 ? (
            <div className="empty-state">
              <h3>No posts match “{search}”.</h3>
              <p>Try a mood, a set name, or a word from a caption.</p>
            </div>
          ) : tab === "media" ? (
            <div className="media-gallery">
              {visible.map((post) => {
                const shoot = SHOOT_BY_ID[post.shootId];
                return (
                  <button
                    key={post.id}
                    className="media-cell"
                    onClick={() => onOpenPost(post)}
                    aria-label={post.caption}
                  >
                    <img
                      src={shoot?.src ?? "/media/post-1.jpg"}
                      alt={shoot?.name ?? "Post"}
                      loading="lazy"
                    />
                    <span>{formatNumber(post.likes)} likes</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="post-grid">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} onOpen={onOpenPost} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
