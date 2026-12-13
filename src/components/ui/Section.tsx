"use client";

import { motion } from "framer-motion";

type Props = { id: string; title: string; intro?: string; children: React.ReactNode };

const ORDER = ["about", "skills", "projects", "github", "certifications", "contact"];

export default function Section({ id, title, intro, children }: Props) {
  const n = ORDER.indexOf(id) + 1;
  return (
    <section id={id} className="section">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {n > 0 && (
            <span className="sec-index mono">
              {String(n).padStart(2, "0")} / {id}
            </span>
          )}
          <h2 className="h2">{title}</h2>
          {intro && <p className="sec-intro">{intro}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}