import { useEffect, useRef, useState } from "react";
import { formatExactMoney, timeAgo } from "../lib/format";
import type { GameState } from "../types";
import { ArrowLeftIcon, ChatIcon, DollarIcon } from "./Icons";
import { InitialsAvatar } from "./Brand";

interface MessagesProps {
  state: GameState;
  onMarkRead: (id?: string) => void;
  onReply: (id: string, text: string) => void;
}

export function Messages({ state, onMarkRead, onReply }: MessagesProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const selected = state.messages.find((message) => message.id === selectedId) ?? null;
  const unread = state.messages.filter((message) => !message.read).length;

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [selectedId, selected?.replies.length]);

  const openThread = (id: string) => {
    setSelectedId(id);
    setDraft("");
    onMarkRead(id);
  };

  const send = () => {
    if (!selected || !draft.trim()) return;
    onReply(selected.id, draft);
    setDraft("");
  };

  return (
    <div className="messages-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Messages</span>
          <h1>Inbox</h1>
          <p>Subscribers, tips and the occasional custom request.</p>
        </div>
        <div className="messages-head-actions">
          <span className="chip">{unread} unread</span>
          <button className="btn btn-soft btn-sm" onClick={() => onMarkRead()}>
            Mark all read
          </button>
        </div>
      </header>

      <div className={`messages-shell ${selected ? "has-thread" : ""}`}>
        <aside className="thread-list" aria-label="Conversations">
          {state.messages.map((message) => (
            <button
              key={message.id}
              className={`thread ${message.id === selectedId ? "is-active" : ""} ${!message.read ? "is-unread" : ""}`}
              onClick={() => openThread(message.id)}
            >
              <span className="thread-avatar">
                <InitialsAvatar name={message.from} color={message.color} size={44} />
                {!message.read ? <span className="unread-dot" /> : null}
              </span>
              <span className="thread-copy">
                <span className="thread-top">
                  <strong>@{message.from}</strong>
                  <small>{timeAgo(message.day, state.day)}</small>
                </span>
                <span className="thread-preview">
                  {message.replies.length > 0
                    ? `You: ${message.replies[message.replies.length - 1]}`
                    : message.text}
                </span>
                {message.tip > 0 ? (
                  <span className="thread-tip">
                    <DollarIcon size={12} /> tipped {formatExactMoney(message.tip)}
                  </span>
                ) : null}
              </span>
            </button>
          ))}
        </aside>

        {selected ? (
          <section className="chat">
            <header className="chat-head">
              <button
                className="icon-btn chat-back"
                onClick={() => setSelectedId(null)}
                aria-label="Back to inbox"
              >
                <ArrowLeftIcon size={19} />
              </button>
              <InitialsAvatar name={selected.from} color={selected.color} size={40} />
              <div className="chat-who">
                <strong>@{selected.from}</strong>
                <span>
                  Fan · {selected.tip > 0 ? `tipped ${formatExactMoney(selected.tip)}` : "no tips yet"}
                </span>
              </div>
              <span className="chat-chip">Subscriber</span>
            </header>

            <div className="chat-body" ref={scroller}>
              <div className="chat-day">{timeAgo(selected.day, state.day)}</div>
              <div className="bubble bubble-fan">
                <p>{selected.text}</p>
              </div>
              {selected.tip > 0 ? (
                <div className="chat-tip">
                  <DollarIcon size={14} /> sent a {formatExactMoney(selected.tip)} tip
                </div>
              ) : null}
              {selected.replies.map((reply, index) => (
                <div className="bubble bubble-you" key={`${selected.id}-reply-${index}`}>
                  <p>{reply}</p>
                </div>
              ))}
            </div>

            <footer className="chat-composer">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") send();
                }}
                placeholder="Write a reply..."
                aria-label="Reply"
              />
              <button className="btn btn-primary btn-sm" onClick={send} disabled={!draft.trim()}>
                Send
              </button>
            </footer>
          </section>
        ) : (
          <section className="chat chat-empty">
            <span className="chat-empty-icon">
              <ChatIcon size={30} />
            </span>
            <h3>Pick a conversation</h3>
            <p>Your subscribers are waiting. Be nice, or don't.</p>
          </section>
        )}
      </div>
    </div>
  );
}
