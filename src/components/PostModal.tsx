import { useState } from "react";
import { BASE_ACCOUNT } from "../data/profile";
import { SHOOT_BY_ID } from "../data/shoots";
import { formatExactMoney, formatNumber, timeAgo } from "../lib/format";
import type { GameState, Post } from "../types";
import { Avatar, VerifiedBadge } from "./Brand";
import { BookmarkIcon, CommentIcon, HeartIcon, ShareIcon } from "./Icons";
import { Modal, ModalClose } from "./Modal";

interface PostModalProps {
  post: Post;
  state: GameState;
  onClose: () => void;
  onNotify: (title: string, body?: string) => void;
}

export function PostModal({ post, state, onClose, onNotify }: PostModalProps) {
  const shoot = SHOOT_BY_ID[post.shootId];
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <Modal onClose={onClose} label="Post" size="md">
      <div className="post-modal">
        <header className="post-modal-head">
          <Avatar size={40} />
          <div className="post-modal-who">
            <strong>
              {BASE_ACCOUNT.displayName} <VerifiedBadge size={15} />
            </strong>
            <span>
              @{BASE_ACCOUNT.handle} · {timeAgo(post.day, state.day)}
            </span>
          </div>
          <ModalClose onClose={onClose} />
        </header>

        <div className="post-media">
          <img src={shoot?.src ?? "/media/post-1.jpg"} alt={shoot?.name ?? "Post"} />
          {post.price > 0 ? (
            <span className="post-own">
              Your post · {formatNumber(post.buyers)} unlocks · {formatExactMoney(post.revenue)}
            </span>
          ) : null}
        </div>

        <div className="post-actions">
          <button
            className={`icon-btn ${liked ? "is-on" : ""}`}
            onClick={() => setLiked((value) => !value)}
            aria-label="Like"
          >
            <HeartIcon size={22} filled={liked} />
          </button>
          <button
            className="icon-btn"
            onClick={() => onNotify("Comments are quiet", "This is a demo — the fans are shy.")}
            aria-label="Comment"
          >
            <CommentIcon size={21} />
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              void navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
              onNotify("Link copied", "Send it to someone who should not see it.");
            }}
            aria-label="Share"
          >
            <ShareIcon size={21} />
          </button>
          <button
            className={`icon-btn ${saved ? "is-on" : ""}`}
            onClick={() => setSaved((value) => !value)}
            aria-label="Bookmark"
          >
            <BookmarkIcon size={21} filled={saved} />
          </button>
        </div>

        <div className="post-body">
          <strong className="post-likes">
            {formatNumber(post.likes + (liked ? 1 : 0))} likes
          </strong>
          <p className="post-caption">{post.caption}</p>
          <p className="post-meta">
            {post.buyers > 0
              ? `${formatNumber(post.buyers)} unlocks · ${formatExactMoney(post.revenue)} earned`
              : "Free post"}
            {post.viral ? " · went viral" : ""}
          </p>
          <button
            className="post-comments"
            onClick={() => onNotify("Comments are quiet", "This is a demo — the fans are shy.")}
          >
            View all {formatNumber(Math.round(post.likes / 14))} comments
          </button>
        </div>
      </div>
    </Modal>
  );
}
