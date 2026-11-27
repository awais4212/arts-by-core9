"use client";

import { useEffect, useRef, useState } from "react";

// Used only for the error fallback button
const INSTAGRAM_URL = "https://www.instagram.com/artsbycore9/";

// Logo shown in the chat header (file in /public)
const LOGO_SRC = "/icon.png";

const WELCOME = {
  role: "assistant",
  content: "Hi! Welcome to Arts by Core9. How can I help you today?",
};

const QUICK_REPLIES = [
  "What services do you offer?",
  "I'd like a quote",
  "Talk to a team member",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function openLink(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function send(textOverride) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    const history = messages.map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });

      const raw = await res.text();
      let data = null;
      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error(`Server returned ${res.status} (non-JSON response)`);
      }

      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Sorry, I had no response.",
          links: data.links || [],
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again, or message our team directly on Instagram.",
          links: [
            { type: "instagram", label: "Chat with us on Instagram", url: INSTAGRAM_URL },
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    send();
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      <style>{css}</style>

      {open && (
        <div className="c9-window" role="dialog" aria-label="Chat with Arts by Core9">
          <div className="c9-header">
            <div className="c9-avatar">
              {logoOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={LOGO_SRC} alt="Arts by Core9" onError={() => setLogoOk(false)} />
              ) : (
                "C9"
              )}
            </div>
            <div className="c9-head-text">
              <div className="c9-title">Arts by Core9</div>
              <div className="c9-status">
                <span className="c9-dot" /> Online · Ask us anything
              </div>
            </div>
            <button className="c9-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="c9-messages">
            {messages.map((m, i) => (
              <div key={i} className={`c9-row ${m.role}`}>
                <div className={`c9-bubble ${m.role}`}>
                  {m.role === "assistant" ? renderContent(m.content) : m.content}
                  {m.links?.map((l) => (
                    <button
                      key={l.url}
                      className={`c9-linkbtn c9-linkbtn-${l.type}`}
                      onClick={() => openLink(l.url)}
                    >
                      {l.type === "instagram" && <InstagramIcon />}
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="c9-chips">
                {QUICK_REPLIES.map((q) => (
                  <button key={q} className="c9-chip" onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="c9-row assistant">
                <div className="c9-bubble assistant c9-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="c9-form" onSubmit={onSubmit}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Type your message..."
              maxLength={1000}
              disabled={loading}
            />
            <button type="submit" className="c9-send" disabled={loading || !input.trim()} aria-label="Send">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        className={`c9-fab ${open ? "is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {!open && <span className="c9-pulse" />}
        <span className="c9-fab-icon">
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3C7.03 3 3 6.58 3 11c0 2.2 1.02 4.2 2.67 5.64-.1 1.2-.55 2.4-1.42 3.36a.5.5 0 00.42.83c1.9-.14 3.43-.87 4.5-1.65.9.2 1.8.32 2.83.32 4.97 0 9-3.58 9-8S16.97 3 12 3z"
                fill="currentColor"
              />
              <path
                d="M12 7.2l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z"
                fill="#e10613"
              />
            </svg>
          )}
        </span>
      </button>
    </>
  );
}

// Turns **bold** and raw URLs into clean elements
function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }

    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,!?;:]+$/, "");
      const trail = part.slice(clean.length);
      return (
        <span key={i}>
          <a href={clean} target="_blank" rel="noopener noreferrer" className="c9-link">
            {clean}
          </a>
          {trail}
        </span>
      );
    }

    return part.replace(/\*/g, "");
  });
}

function renderContent(text) {
  const lines = String(text).split("\n");
  const out = [];
  let bullets = [];

  const flush = () => {
    if (bullets.length) {
      out.push(
        <ul key={`ul-${out.length}`}>
          {bullets.map((b, i) => (
            <li key={i}>{renderInline(b)}</li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };

  lines.forEach((line) => {
    const bullet = line.match(/^\s*[*\-•]\s+(.*)$/);
    if (bullet) {
      bullets.push(bullet[1]);
    } else if (line.trim()) {
      flush();
      out.push(<p key={`p-${out.length}`}>{renderInline(line.trim())}</p>);
    } else {
      flush();
    }
  });
  flush();
  return out;
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const css = `
.c9-fab {
  position: fixed;
  left: 22px;
  bottom: 22px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: linear-gradient(145deg, #ff2d3d 0%, #e10613 45%, #8f000b 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 9999;
  box-shadow: 0 10px 30px rgba(225, 6, 19, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.c9-fab:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 14px 38px rgba(225, 6, 19, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
.c9-fab.is-open { background: linear-gradient(145deg, #1c1c22, #0b0b0e); box-shadow: 0 10px 30px rgba(0,0,0,0.6); }
.c9-fab-icon { display: flex; position: relative; z-index: 2; }
.c9-pulse {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid rgba(225, 6, 19, 0.7);
  animation: c9-pulse 2.4s ease-out infinite;
  z-index: 1;
}
@keyframes c9-pulse {
  0% { transform: scale(1); opacity: 0.8; }
  100% { transform: scale(1.7); opacity: 0; }
}

.c9-window {
  position: fixed;
  left: 22px;
  bottom: 96px;
  width: 372px;
  max-width: calc(100vw - 24px);
  height: 540px;
  max-height: calc(100vh - 120px);
  background: #0b0b0f;
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.7), 0 0 50px rgba(225, 6, 19, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 9999;
  animation: c9-pop 0.22s ease-out;
  transform-origin: bottom left;
}
@keyframes c9-pop {
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.c9-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: linear-gradient(135deg, #2a0409 0%, #12060a 60%, #0b0b0f 100%);
  border-bottom: 1px solid rgba(225, 6, 19, 0.35);
}
.c9-avatar {
  width: 42px; height: 42px;
  border-radius: 50%;
  background: #0b0b0f;
  border: 1px solid rgba(225, 6, 19, 0.6);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 14px; letter-spacing: 0.5px;
  box-shadow: 0 0 18px rgba(225, 6, 19, 0.45);
  flex-shrink: 0;
  overflow: hidden;
}
.c9-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }

.c9-bubble p { margin: 0 0 8px; }
.c9-bubble p:last-child, .c9-bubble ul:last-child { margin-bottom: 0; }
.c9-bubble ul { margin: 0 0 8px; padding-left: 18px; }
.c9-bubble li { margin-bottom: 5px; }
.c9-bubble strong { color: #fff; font-weight: 600; }
.c9-link { color: #ff5a67; text-decoration: underline; word-break: break-all; }
.c9-link:hover { color: #ff8a93; }
.c9-head-text { flex: 1; min-width: 0; }
.c9-title { font-weight: 600; font-size: 15px; }
.c9-status { font-size: 11.5px; color: #a1a1aa; display: flex; align-items: center; gap: 6px; margin-top: 2px; }
.c9-dot { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.c9-close {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  color: #e4e4e7;
  width: 30px; height: 30px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: background 0.15s;
}
.c9-close:hover { background: rgba(225, 6, 19, 0.5); }

.c9-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  scrollbar-width: thin;
  scrollbar-color: #3f3f46 transparent;
}
.c9-row { display: flex; }
.c9-row.user { justify-content: flex-end; }
.c9-row.assistant { justify-content: flex-start; }

.c9-bubble {
  max-width: 84%;
  padding: 10px 14px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;
}
.c9-bubble.user {
  background: linear-gradient(145deg, #f01a2b, #b3000f);
  color: #fff;
  border-bottom-right-radius: 4px;
  box-shadow: 0 4px 14px rgba(225, 6, 19, 0.25);
}
.c9-bubble.assistant {
  background: #17171d;
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #e4e4e7;
  border-bottom-left-radius: 4px;
}

.c9-linkbtn {
  margin-top: 10px;
  width: 100%;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px 12px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(145deg, #ff2d3d, #b3000f);
  transition: transform 0.15s, filter 0.15s;
}
.c9-linkbtn:hover { transform: translateY(-1px); filter: brightness(1.1); }
.c9-linkbtn-instagram {
  background: linear-gradient(135deg, #f58529 0%, #dd2a7b 45%, #8134af 80%, #515bd4 100%);
}
.c9-linkbtn-behance { background: linear-gradient(135deg, #1769ff, #0b3fb3); }
.c9-linkbtn-discord { background: linear-gradient(135deg, #5865f2, #3b45c4); }

.c9-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2px; }
.c9-chip {
  background: transparent;
  color: #f4f4f5;
  border: 1px solid rgba(225, 6, 19, 0.55);
  border-radius: 999px;
  padding: 7px 13px;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.c9-chip:hover { background: rgba(225, 6, 19, 0.2); border-color: #ff2d3d; }

.c9-typing { display: flex; gap: 5px; align-items: center; padding: 14px 16px; }
.c9-typing span {
  width: 6px; height: 6px; border-radius: 50%;
  background: #e10613;
  animation: c9-bounce 1.2s infinite ease-in-out;
}
.c9-typing span:nth-child(2) { animation-delay: 0.15s; }
.c9-typing span:nth-child(3) { animation-delay: 0.3s; }
@keyframes c9-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-4px); opacity: 1; }
}

.c9-form {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  background: #0b0b0f;
}
.c9-form textarea {
  flex: 1;
  resize: none;
  background: #15151b;
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 10px 12px;
  font: inherit;
  font-size: 14px;
  max-height: 90px;
  outline: none;
  transition: border-color 0.15s;
}
.c9-form textarea::placeholder { color: #71717a; }
.c9-form textarea:focus { border-color: #e10613; }
.c9-send {
  width: 42px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(145deg, #ff2d3d, #b3000f);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: filter 0.15s;
}
.c9-send:hover:not(:disabled) { filter: brightness(1.15); }
.c9-send:disabled { opacity: 0.35; cursor: not-allowed; }

@media (max-width: 480px) {
  .c9-fab { left: 14px; bottom: 14px; width: 54px; height: 54px; }
  .c9-window {
    left: 8px;
    right: 8px;
    bottom: 80px;
    width: auto;
    max-width: none;
  }
}
`;