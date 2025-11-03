"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type GlowCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent?: string;
};

const accents: Record<string, { background: string; text: string }> = {
  gold: { background: "bg-gold/10", text: "text-gold" },
  sage: { background: "bg-sage/10", text: "text-sage" },
  coral: { background: "bg-coral/10", text: "text-coral" }
};

export function GlowCard({ title, description, icon, accent = "gold" }: GlowCardProps) {
  const palette = accents[accent] ?? accents.gold;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-8 shadow-card backdrop-blur-sm"
    >
      <div className="absolute inset-x-10 top-0 -z-10 h-24 rounded-full bg-white/80 blur-3xl" />
      <span className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${palette.background} ${palette.text}`}>
        {icon}
      </span>
      <h3 className="font-display text-2xl text-grape/95">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-grape/75">{description}</p>
    </motion.article>
  );
}
