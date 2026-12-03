"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";

const KEY = "cookie-consent";
const EVENT = "cookie-consent-change";

const css = `
.cookie {
  position: fixed;
  z-index: 60;
  left: 1rem;
  right: 1rem;
  bottom: max(1rem, env(safe-area-inset-bottom));
  max-width: 26rem;
  padding: 1.1rem 1.2rem;
  background: var(--card, #fff);
  color: var(--fg, #111);
  border: 1px solid var(--line, #ddd);
  border-radius: 1.1rem;
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.45);
}
@media (min-width: 640px) {
  .cookie { left: auto; right: 1.25rem; bottom: 1.25rem; }
}
.cookie-title { margin: 0 0 0.3rem; font-weight: 700; }
.cookie-text { margin: 0 0 0.9rem; font-size: 0.92rem; line-height: 1.5; color: var(--muted, #666); }
.cookie-actions { display: flex; gap: 0.6rem; }
.cookie-btn {
  flex: 1;
  min-height: 2.75rem;
  border-radius: 999px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid var(--fg, #111);
}
.cookie-btn.primary { background: var(--fg, #111); color: var(--bg, #fff); }
.cookie-btn.ghost { background: transparent; color: var(--fg, #111); border-color: var(--line, #ddd); }
.cookie-btn:hover { border-color: var(--ember, #e8501a); }
`;

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return "blocked"; // storage unavailable: don't nag the visitor
  }
}

/** Use this later before loading analytics: only run it when it returns true. */
export function hasAnalyticsConsent(): boolean {
  return read() === "accepted";
}

export default function CookieBanner() {
  // "server" keeps the banner out of the server-rendered HTML, so there is no hydration mismatch.
  const value = useSyncExternalStore(subscribe, read, () => "server");

  const choose = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  };

  if (value !== null) return null;

  return (
    <>
      <style>{css}</style>
      <motion.aside
        className="cookie"
        role="dialog"
        aria-label="Privacy notice"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 24, delay: 0.8 }}
      >
        <p className="cookie-title">A quick privacy note</p>
        <p className="cookie-text">
          This site remembers your light or dark mode choice. If you agree, it may also count anonymous visits to see
          which sections people read. No names, no ads, nothing sold.
        </p>
        <div className="cookie-actions">
          <button className="cookie-btn primary" onClick={() => choose("accepted")}>Accept</button>
          <button className="cookie-btn ghost" onClick={() => choose("declined")}>Decline</button>
        </div>
      </motion.aside>
    </>
  );
}