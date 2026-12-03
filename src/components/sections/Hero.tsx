"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const delay = deleting ? 40 : text === word ? 1400 : 85;
    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const [imgOk, setImgOk] = useState(true);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <header id="top" className="hero" onMouseMove={onMove}>
      <div className="hero-grid" />

      {/* Mayon Volcano silhouette, a nod to Albay */}
      <svg className="cone" viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="crater" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--ember)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--ember)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="52" r="46" fill="url(#crater)" />
        <path
          d="M0 260 L0 236 C120 226 220 206 300 150 C340 122 370 80 400 52 C430 80 460 122 500 150 C580 206 680 226 800 236 L800 260 Z"
          fill="var(--cone)"
        />
      </svg>

      <div className="wrap hero-inner">
        <div>
          <motion.p className="greet script" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            hello, I&apos;m
          </motion.p>
          <motion.h1 className="name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            {profile.name}
          </motion.h1>
          <motion.div className="role-line mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {"> "}
            {role}
            <span className="caret" aria-hidden="true" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
            <p className="tagline">{profile.tagline}</p>
            <p className="lead">{profile.intro}</p>
            <div className="btn-row">
              <a className="btn" href="#projects">See my projects</a>
              <a className="btn ghost" href="#contact">Get in touch</a>
              <a className="btn ghost" href="/resume.pdf" download="Patrick-Ramos-Resume.pdf">Download resume</a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="portrait"
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          whileHover={{ rotate: 1.5, scale: 1.02 }}
        >
          {imgOk ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.portrait} alt={`Portrait of ${profile.name}`} onError={() => setImgOk(false)} />
          ) : (
            <div className="portrait-fallback script">pat</div>
          )}
        </motion.div>
      </div>
    </header>
  );
}
