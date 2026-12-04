import { useState } from "react";
import { BASE_ACCOUNT } from "./data/profile";
import { countAffordableUpgrades } from "./game/engine";
import { hasAgeVerification, rememberAgeVerification } from "./game/storage";
import { useGame } from "./game/useGame";
import { formatExactMoney } from "./lib/format";
import type { Post, Tab } from "./types";
import { AgeDenied, AgeGate } from "./components/AgeGate";
import { Logo } from "./components/Brand";
import { Composer } from "./components/Composer";
import { HelpModal } from "./components/HelpModal";
import { Insights } from "./components/Insights";
import { Messages } from "./components/Messages";
import { PostModal } from "./components/PostModal";
import { Profile } from "./components/Profile";
import { Rail } from "./components/Rail";
import { SideNav } from "./components/SideNav";
import { Studio } from "./components/Studio";
import { Toasts } from "./components/Toasts";
import { TopBar } from "./components/TopBar";
import { Wallet } from "./components/Wallet";

export function App() {
  const game = useGame();
  const { state, derived } = game;
  const [verified, setVerified] = useState<boolean>(() => hasAgeVerification());
  const [denied, setDenied] = useState(false);
  const [tab, setTab] = useState<Tab>("profile");
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const activePost: Post | null =
    state.posts.find((post) => post.id === activePostId) ?? null;
  const affordable = countAffordableUpgrades(state);

  if (!verified) {
    if (denied) return <AgeDenied />;
    return (
      <AgeGate
        onEnter={() => {
          rememberAgeVerification();
          setVerified(true);
        }}
        onLeave={() => setDenied(true)}
      />
    );
  }

  const openComposer = () => setComposerOpen(true);

  const handleSearch = (value: string) => {
    setSearch(value);
    if (value && tab !== "profile") setTab("profile");
  };

  const handleShare = () => {
    void navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    game.notify({
      kind: "info",
      emoji: "🔗",
      title: "Profile link copied",
      body: "Send it to someone with taste.",
    });
  };

  const handleSubscribe = () => {
    game.notify({
      kind: "info",
      emoji: "💎",
      title: "This is your page",
      body: `Fans see this button at ${formatExactMoney(state.subPrice)}/mo. You are the creator — grow it in Studio.`,
    });
  };

  const handleEndDay = () => {
    if (state.energy > 0) {
      game.notify({
        kind: "info",
        emoji: "📸",
        title: "Uploads left on the table",
        body: `You still have ${state.energy} ${state.energy === 1 ? "upload" : "uploads"} today. Use them before collecting.`,
      });
      return;
    }
    game.advanceDay();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCreator = (handle: string) => {
    if (handle === BASE_ACCOUNT.handle) {
      setTab("profile");
      return;
    }
    game.notify({
      kind: "info",
      emoji: "🌙",
      title: "Fictional creator",
      body: "Only Ava's page is playable in this demo. The rest are set dressing.",
    });
  };

  return (
    <div className="app">
      <TopBar
        cash={state.cash}
        energy={state.energy}
        unread={game.unread}
        search={search}
        onSearch={handleSearch}
        onProfile={() => setTab("profile")}
        onCompose={openComposer}
        onWallet={() => setTab("wallet")}
        onMessages={() => setTab("dms")}
        onNotifications={() =>
          game.notify({
            kind: "info",
            emoji: "🔔",
            title: "No new notifications",
            body: "The fans are asleep. For once.",
          })
        }
      />

      <div className={`shell ${tab === "profile" ? "has-rail" : ""}`}>
        <SideNav
          tab={tab}
          unread={game.unread}
          affordable={affordable}
          onTab={setTab}
          onHelp={() => setHelpOpen(true)}
        />

        <main className="main">
          {tab === "profile" ? (
            <Profile
              state={state}
              derived={derived}
              search={search}
              onSearch={setSearch}
              onCompose={openComposer}
              onOpenPost={(post) => setActivePostId(post.id)}
              onShare={handleShare}
              onMessage={() => setTab("dms")}
              onSubscribe={handleSubscribe}
              onDismissIntro={game.dismissIntro}
            />
          ) : null}
          {tab === "studio" ? (
            <Studio
              state={state}
              derived={derived}
              onBuy={(id) => game.buy(id)}
              onCompose={openComposer}
            />
          ) : null}
          {tab === "wallet" ? (
            <Wallet
              state={state}
              derived={derived}
              onEndDay={handleEndDay}
              onCompose={openComposer}
            />
          ) : null}
          {tab === "insights" ? <Insights state={state} onReset={game.reset} /> : null}
          {tab === "dms" ? (
            <Messages state={state} onMarkRead={game.markMessagesRead} onReply={game.reply} />
          ) : null}
        </main>

        {tab === "profile" ? (
          <Rail
            state={state}
            derived={derived}
            onEndDay={handleEndDay}
            onCompose={openComposer}
            onSubPrice={game.setSubPrice}
            onOpenCreator={handleOpenCreator}
          />
        ) : null}
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <Logo compact />
          <p>
            OnlyYours is an unofficial parody and a browser game. Fictional creators, AI-generated
            imagery, no real payments or subscriptions. Not affiliated with OnlyFans. 18+ only.
          </p>
          <span>© 2026 OnlyYours</span>
        </div>
      </footer>

      {composerOpen ? (
        <Composer
          state={state}
          derived={derived}
          onClose={() => setComposerOpen(false)}
          onPost={(input) => game.createPost(input)}
          onShop={() => {
            setComposerOpen(false);
            setTab("studio");
          }}
        />
      ) : null}

      {activePost ? (
        <PostModal
          post={activePost}
          state={state}
          onClose={() => setActivePostId(null)}
          onNotify={(title, body) => game.notify({ kind: "info", emoji: "💬", title, body })}
        />
      ) : null}

      {helpOpen ? <HelpModal onClose={() => setHelpOpen(false)} /> : null}

      <Toasts toasts={game.toasts} onDismiss={game.dismissToast} />
    </div>
  );
}
