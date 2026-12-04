import { formatExactMoney } from "../lib/format";
import { useCountUp } from "../hooks/useCountUp";
import { Avatar, Logo } from "./Brand";
import { BellIcon, ChatIcon, PlusIcon, SearchIcon, WalletIcon } from "./Icons";

interface TopBarProps {
  cash: number;
  energy: number;
  unread: number;
  search: string;
  onSearch: (value: string) => void;
  onProfile: () => void;
  onCompose: () => void;
  onWallet: () => void;
  onMessages: () => void;
  onNotifications: () => void;
}

export function TopBar({
  cash,
  energy,
  unread,
  search,
  onSearch,
  onProfile,
  onCompose,
  onWallet,
  onMessages,
  onNotifications,
}: TopBarProps) {
  const balance = useCountUp(cash);
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand-btn" onClick={onProfile} aria-label="OnlyYours home">
          <Logo />
        </button>

        <label className="search">
          <SearchIcon size={18} />
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search posts and sets"
            aria-label="Search"
          />
        </label>

        <div className="top-actions">
          <button className="balance-pill" onClick={onWallet} aria-label="Open wallet">
            <WalletIcon size={16} />
            <span>{formatExactMoney(balance)}</span>
          </button>
          <span className="uploads-chip">{energy} uploads left</span>
          <button className="btn btn-primary btn-sm new-post" onClick={onCompose}>
            <PlusIcon size={16} />
            <span>New post</span>
          </button>
          <button
            className="icon-btn dot-btn"
            onClick={onMessages}
            aria-label="Messages"
            data-dot={unread > 0 ? "true" : undefined}
          >
            <ChatIcon size={21} />
          </button>
          <button className="icon-btn" onClick={onNotifications} aria-label="Notifications">
            <BellIcon size={21} />
          </button>
          <button className="top-avatar" onClick={onProfile} aria-label="Your profile">
            <Avatar size={34} />
          </button>
        </div>
      </div>
    </header>
  );
}
