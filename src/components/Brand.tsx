export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`logo ${compact ? "is-compact" : ""}`}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="20" fill="#00aff0" />
          <circle cx="20" cy="20" r="9" fill="none" stroke="#fff" strokeWidth="5" />
        </svg>
      </span>
      <span className="logo-word">
        only<span>yours</span>
      </span>
    </span>
  );
}

export function VerifiedBadge({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      className="verified"
      role="img"
      aria-label="Verified creator"
    >
      <circle cx="10" cy="10" r="10" fill="#00aff0" />
      <path
        d="M5.6 10.5l2.7 2.7 6-6"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Avatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      className={`avatar ${className}`}
      src="/media/avatar.jpg"
      alt="Ava Voss"
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}

export function InitialsAvatar({
  name,
  color,
  size = 40,
}: {
  name: string;
  color: string;
  size?: number;
}) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  return (
    <span
      className="initials-avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.36),
        background: color,
      }}
    >
      {initials}
    </span>
  );
}
