"use client";

import { motion } from "framer-motion";

type Props = { id: string; title: string; intro?: string; children: React.ReactNode };

export default function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="h2">{title}</h2>
          {intro && <p className="sec-intro">{intro}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
