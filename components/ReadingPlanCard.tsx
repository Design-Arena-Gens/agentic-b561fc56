"use client";

import { motion } from "framer-motion";

type ReadingPlanCardProps = {
  title: string;
  duration: string;
  description: string;
  focus: string;
};

export function ReadingPlanCard({ title, duration, description, focus }: ReadingPlanCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-3xl border border-sage/20 bg-white/80 p-6 shadow-card backdrop-blur"
    >
      <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-gold/80 via-gold to-gold/60" />
      <span className="inline-block rounded-full bg-sage/10 px-4 py-1 text-sm text-sage">{duration}</span>
      <h3 className="mt-5 font-display text-2xl text-grape">{title}</h3>
      <p className="mt-3 text-base text-grape/70">{description}</p>
      <p className="mt-4 text-sm uppercase tracking-[0.25em] text-gold">{focus}</p>
    </motion.div>
  );
}
