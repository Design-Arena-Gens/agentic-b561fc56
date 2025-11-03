"use client";

import { motion } from "framer-motion";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="flex h-full flex-col justify-between rounded-3xl border border-white/60 bg-white/70 p-7 text-left shadow-card backdrop-blur"
    >
      <blockquote className="text-lg leading-relaxed text-grape/80">“{quote}”</blockquote>
      <figcaption className="mt-6">
        <p className="font-semibold text-grape">{name}</p>
        <p className="text-sm text-grape/60">{role}</p>
      </figcaption>
    </motion.figure>
  );
}
