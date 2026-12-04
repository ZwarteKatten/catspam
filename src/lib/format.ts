export function formatExactMoney(value: number): string {
  const n = Math.round(value);
  return `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US")}`;
}

export function formatPrice(value: number): string {
  return Number.isInteger(value)
    ? `$${value.toLocaleString("en-US")}`
    : `$${value.toFixed(2)}`;
}

export function formatNumber(value: number): string {
  const n = Math.round(value);
  if (Math.abs(n) >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (Math.abs(n) >= 10_000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString("en-US");
}

export function timeAgo(day: number, currentDay: number): string {
  const diff = currentDay - day;
  if (diff <= 0) return "just now";
  if (diff === 1) return "1d ago";
  if (diff < 30) return `${diff}d ago`;
  return `${Math.floor(diff / 7)}w ago`;
}
