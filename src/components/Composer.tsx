import { useMemo, useState } from "react";
import { captionVibe, captionsForVibe, neutralCaption } from "../data/captions";
import { RARITY_LABEL, SHOOTS, SHOOT_BY_ID, VIBE_META } from "../data/shoots";
import { estimatePost } from "../game/engine";
import { formatExactMoney, formatNumber, formatPrice } from "../lib/format";
import type { CaptionVibe, Derived, GameState } from "../types";
import { CheckIcon, CameraIcon } from "./Icons";
import { Modal, ModalClose } from "./Modal";

interface ComposerProps {
  state: GameState;
  derived: Derived;
  onClose: () => void;
  onPost: (input: {
    shootId: string;
    caption: string;
    vibe: CaptionVibe;
    price: number;
  }) => void;
  onShop: () => void;
}

export function Composer({ state, derived, onClose, onPost, onShop }: ComposerProps) {
  const owned = SHOOTS.filter((shoot) => state.ownedShootIds.includes(shoot.id));
  const [shootId, setShootId] = useState(owned[0]?.id ?? SHOOTS[0].id);
  const shoot = SHOOT_BY_ID[shootId] ?? SHOOTS[0];
  const [caption, setCaption] = useState("");
  const [price, setPrice] = useState(9);

  const vibe: CaptionVibe = caption.trim() ? captionVibe(caption) : "neutral";
  const suggestions = useMemo(
    () => [...captionsForVibe(shoot.vibe, 3), neutralCaption()],
    [shoot.vibe],
  );
  const estimate = useMemo(
    () => estimatePost(state, { shootId, caption, vibe, price }, derived),
    [state, derived, shootId, caption, vibe, price],
  );
  const matches = vibe === shoot.vibe;
  const canPost = state.energy > 0;

  const handlePost = () => {
    if (!canPost) return;
    onPost({ shootId, caption: caption.trim(), vibe, price });
    onClose();
  };

  return (
    <Modal onClose={onClose} label="Create a post" size="lg">
      <div className="composer">
        <header className="composer-head">
          <div>
            <h2>New post</h2>
            <p>Pick a set, caption it, name your price.</p>
          </div>
          <ModalClose onClose={onClose} />
        </header>

        <div className="composer-body">
          <section className="composer-section">
            <div className="section-head">
              <h3>Choose a set</h3>
              <span>{owned.length} in your library</span>
            </div>
            <div className="media-picker">
              {owned.map((item) => (
                <button
                  key={item.id}
                  className={`media-option ${item.id === shootId ? "is-selected" : ""}`}
                  onClick={() => setShootId(item.id)}
                  aria-pressed={item.id === shootId}
                >
                  <img src={item.src} alt={item.name} loading="lazy" />
                  <span className="media-option-copy">
                    <strong>{item.name}</strong>
                    <span className={`rarity rarity-${item.rarity}`}>
                      {RARITY_LABEL[item.rarity]}
                    </span>
                  </span>
                  {item.id === shootId ? (
                    <span className="media-check">
                      <CheckIcon size={14} />
                    </span>
                  ) : null}
                </button>
              ))}
              <button className="media-option media-more" onClick={onShop}>
                <span className="media-more-icon">
                  <CameraIcon size={22} />
                </span>
                <strong>Book another shoot</strong>
                <span>New sets in Studio</span>
              </button>
            </div>
          </section>

          <section className="composer-section">
            <div className="section-head">
              <h3>Caption</h3>
              <span>{caption.length}/140</span>
            </div>
            <textarea
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={140}
              rows={3}
              placeholder="Say something they'll think about later..."
              aria-label="Caption"
            />
            <div className="caption-chips">
              {suggestions.map((suggestion) => (
                <button key={suggestion} onClick={() => setCaption(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>
            <p className={`vibe-hint ${matches ? "is-match" : ""}`}>
              {VIBE_META[shoot.vibe].emoji} Set mood: <strong>{VIBE_META[shoot.vibe].label}</strong>
              {matches
                ? " — matches your caption (+22% quality)"
                : vibe === "neutral"
                  ? " — neutral caption (+5% quality)"
                  : ` — caption reads ${VIBE_META[vibe as keyof typeof VIBE_META]?.label ?? "neutral"} (-4% quality)`}
            </p>
          </section>

          <section className="composer-section">
            <div className="section-head">
              <h3>Price</h3>
              <span>You keep 80% · one-time unlock</span>
            </div>
            <div className="price-grid">
              {derived.tiers.map((tier) => (
                <button
                  key={tier}
                  className={`price-option ${tier === price ? "is-active" : ""}`}
                  aria-pressed={tier === price}
                  onClick={() => setPrice(tier)}
                >
                  {tier === 0 ? "Free" : formatPrice(tier)}
                </button>
              ))}
            </div>
            <div className="estimate">
              <div>
                <span>Est. buyers</span>
                <strong>{formatNumber(estimate.buyers)}</strong>
              </div>
              <div>
                <span>You earn</span>
                <strong>{formatExactMoney(estimate.revenue)}</strong>
              </div>
              <div>
                <span>New fans</span>
                <strong>+{formatNumber(estimate.fans)}</strong>
              </div>
            </div>
          </section>
        </div>

        <footer className="composer-foot">
          <span className={`upload-note ${!canPost ? "is-out" : ""}`}>
            {canPost
              ? `${state.energy} upload${state.energy === 1 ? "" : "s"} left today`
              : "No uploads left — collect your payout to reset."}
          </span>
          <div className="composer-buttons">
            <button className="btn btn-soft" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handlePost} disabled={!canPost}>
              Post
            </button>
          </div>
        </footer>
      </div>
    </Modal>
  );
}
