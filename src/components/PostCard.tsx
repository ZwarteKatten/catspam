import { SHOOT_BY_ID } from "../data/shoots";
import { isPostLocked } from "../game/engine";
import { formatNumber, formatPrice } from "../lib/format";
import type { Post } from "../types";
import { HeartIcon, LockIcon } from "./Icons";

interface PostCardProps {
  post: Post;
  onOpen: (post: Post) => void;
}

export function PostCard({ post, onOpen }: PostCardProps) {
  const shoot = SHOOT_BY_ID[post.shootId];
  const locked = isPostLocked(post);
  return (
    <button
      className={`tile ${locked ? "is-locked" : ""}`}
      onClick={() => onOpen(post)}
      aria-label={`${post.caption}${locked ? `, PPV ${formatPrice(post.price)}` : ""}`}
    >
      <img src={shoot?.src ?? "/media/post-1.jpg"} alt={shoot?.name ?? "Post"} loading="lazy" />
      {locked ? (
        <span className="tile-lock">
          <LockIcon size={17} />
          <span>PPV</span>
        </span>
      ) : null}
      <span className="tile-price">{post.price === 0 ? "Free" : formatPrice(post.price)}</span>
      {post.viral ? <span className="tile-viral">Viral</span> : null}
      <span className="tile-likes">
        <HeartIcon size={13} filled />
        {formatNumber(post.likes)}
      </span>
      <span className="tile-caption">{post.caption}</span>
    </button>
  );
}
