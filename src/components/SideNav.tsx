import type { Tab } from "../types";
import { Avatar } from "./Brand";
import {
  ChartIcon,
  ChatIcon,
  HelpIcon,
  HomeIcon,
  SparkIcon,
  WalletIcon,
} from "./Icons";

interface SideNavProps {
  tab: Tab;
  unread: number;
  affordable: number;
  onTab: (tab: Tab) => void;
  onHelp: () => void;
}

const ITEMS: { id: Tab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "dms", label: "Messages" },
  { id: "studio", label: "Studio" },
  { id: "wallet", label: "Wallet" },
  { id: "insights", label: "Insights" },
];

function iconFor(tab: Tab) {
  switch (tab) {
    case "profile":
      return <HomeIcon size={20} />;
    case "dms":
      return <ChatIcon size={20} />;
    case "studio":
      return <SparkIcon size={20} />;
    case "wallet":
      return <WalletIcon size={20} />;
    case "insights":
      return <ChartIcon size={20} />;
  }
}

export function SideNav({ tab, unread, affordable, onTab, onHelp }: SideNavProps) {
  return (
    <aside className="sidenav">
      <div className="creator-mini">
        <span className="creator-mini-avatar">
          <Avatar size={44} />
          <span className="online-dot" aria-label="Online" />
        </span>
        <div className="creator-mini-copy">
          <strong>Ava Voss</strong>
          <span>@avavoss</span>
        </div>
      </div>

      <nav className="nav-list" aria-label="Main">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? "is-active" : ""}`}
            onClick={() => onTab(item.id)}
          >
            <span className="nav-icon">{iconFor(item.id)}</span>
            <span className="nav-label">{item.label}</span>
            {item.id === "dms" && unread > 0 ? (
              <span className="nav-badge">{unread}</span>
            ) : null}
            {item.id === "studio" && affordable > 0 ? (
              <span className="nav-badge nav-badge-green">{affordable}</span>
            ) : null}
          </button>
        ))}
        <button className="nav-item" onClick={onHelp}>
          <span className="nav-icon">
            <HelpIcon size={20} />
          </span>
          <span className="nav-label">How it works</span>
        </button>
      </nav>

      <div className="sidenav-foot">
        <p>18+ · fictional creators · AI-generated images</p>
        <p>Unofficial parody. Not affiliated with OnlyFans.</p>
        <span className="sidenav-credit">OnlyYours · 2026</span>
      </div>
    </aside>
  );
}
