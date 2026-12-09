"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = ["What has Pat built?", "What are Pat's skills?", "Is Pat open to internships?"];

const css = `
.chat-launch { position: fixed; z-index: 50; left: 1rem; bottom: max(1rem, env(safe-area-inset-bottom)); display: flex; align-items: center; gap: 0.6rem;
  padding: 0.55rem 1.1rem 0.55rem 0.55rem; border-radius: 999px; border: 1px solid var(--line, #ddd); background: var(--card, #fff);
  color: var(--fg, #111); font: inherit; font-weight: 600; cursor: pointer; box-shadow: 0 10px 30px -12px rgba(0,0,0,.5); }
.chat-launch:hover { border-color: var(--ember, #e8501a); }
.chat-ic { width: 2.2rem; height: 2.2rem; border-radius: 50%; display: grid; place-items: center; background: var(--fg, #111); color: var(--bg, #fff); font-size: 1rem; }
.chat-panel { position: fixed; z-index: 55; left: 1rem; bottom: max(1rem, env(safe-area-inset-bottom)); width: min(24rem, calc(100vw - 2rem));
  height: min(34rem, 78svh); display: flex; flex-direction: column; background: var(--card, #fff); color: var(--fg, #111);
  border: 1px solid var(--line, #ddd); border-radius: 1.2rem; box-shadow: 0 25px 60px -20px rgba(0,0,0,.55); overflow: hidden; }
.chat-head { display: flex; align-items: center; justify-content: space-between; padding: 0.8rem 1rem; border-bottom: 1px solid var(--line, #ddd); font-weight: 700; }
.chat-x { width: 2.2rem; height: 2.2rem; border-radius: 50%; border: 1px solid var(--line, #ddd); background: transparent; color: inherit; cursor: pointer; font-size: 1rem; }
.chat-body { flex: 1; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: 0.6rem; }
.chat-msg { max-width: 86%; padding: 0.6rem 0.85rem; border-radius: 1rem; font-size: 0.93rem; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; }
.chat-msg.assistant { align-self: flex-start; background: var(--bg, #f3f4f6); }
.chat-msg.user { align-self: flex-end; background: var(--fg, #111); color: var(--bg, #fff); }
.chat-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.chat-chip { font: inherit; font-size: 0.82rem; padding: 0.4rem 0.75rem; border-radius: 999px; border: 1px solid var(--line, #ddd); background: transparent; color: inherit; cursor: pointer; }
.chat-chip:hover { border-color: var(--ember, #e8501a); }
.chat-form { display: flex; gap: 0.5rem; padding: 0.7rem; border-top: 1px solid var(--line, #ddd); }
.chat-input { flex: 1; min-width: 0; font: inherit; font-size: 16px; padding: 0.65rem 0.8rem; border-radius: 999px; border: 1px solid var(--line, #ddd); background: var(--bg, #fff); color: var(--fg, #111); }
.chat-send { min-width: 2.75rem; min-height: 2.75rem; border-radius: 50%; border: 0; background: var(--fg, #111); color: var(--bg, #fff); cursor: pointer; font-size: 1.1rem; }
.chat-send:disabled { opacity: 0.4; cursor: default; }
.chat-note { margin: 0; padding: 0 1rem 0.6rem; font-size: 0.72rem; color: var(--muted, #666); }
`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm Ask Pat. Ask me about Patrick's projects, skills or certificates." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  async function send(text: string) {
    const content = text.trim().slice(0, 500);
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const json = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      const reply = res.ok && json.reply ? json.reply : json.error || "Something went wrong. Please try again.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "I couldn't connect. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{css}</style>
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launch"
            className="chat-launch"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Open chat: Ask Pat"
          >
            <span className="chat-ic" aria-hidden="true">✦</span>
            Ask Pat
          </motion.button>
        )}
        {open && (
          <motion.section
            key="panel"
            className="chat-panel"
            role="dialog"
            aria-label="Ask Pat chat"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <div className="chat-head">
              <span>Ask Pat</span>
              <button className="chat-x" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
            </div>
            <div className="chat-body">
              {messages.map((m, i) => (
                <div key={i} className={`chat-msg ${m.role}`}>{m.content}</div>
              ))}
              {messages.length === 1 && (
                <div className="chat-chips">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} className="chat-chip" onClick={() => send(s)}>{s}</button>
                  ))}
                </div>
              )}
              {loading && <div className="chat-msg assistant">Typing...</div>}
              <div ref={endRef} />
            </div>
            <p className="chat-note">AI answers can be wrong. Please don&apos;t share personal information.</p>
            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                className="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Pat's work..."
                maxLength={500}
                aria-label="Your question"
              />
              <button className="chat-send" type="submit" disabled={loading || !input.trim()} aria-label="Send">➤</button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}