"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_-+";

/** Letters scramble briefly, then settle into the real text. */
export default function DecodeText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const total = 26;
    const id = setInterval(() => {
      frame++;
      const settled = Math.floor((frame / total) * text.length);
      setDisplay(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame >= total) {
        clearInterval(id);
        setDisplay(text);
      }
    }, 45);
    return () => clearInterval(id);
  }, [text]);

  return (
    <>
      <span aria-hidden="true">{display}</span>
      <span className="sr">{text}</span>
    </>
  );
}