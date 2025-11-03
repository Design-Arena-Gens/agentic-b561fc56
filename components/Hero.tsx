"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/70 p-12 text-center shadow-halo backdrop-blur-lg sm:p-16">
      <div className="absolute inset-x-10 -top-16 h-48 rounded-full bg-gold/30 blur-3xl" />
      <motion.span
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center rounded-full bg-gold/10 px-4 py-1 text-sm uppercase tracking-[0.35em] text-gold"
      >
        Утренний рассвет слова
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1 }}
        className="mt-6 font-display text-4xl text-grape sm:text-6xl"
      >
        Мир, свет и глубина Писания
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-grape/70"
      >
        Погрузитесь в созерцательное чтение Библии среди мягкого света рассвета. Пространство,
        где каждая страница звучит золотым сиянием, а сердце находит мир.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <Link
          href="#plans"
          className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-gold/30 transition hover:bg-gold/90"
        >
          Начать утренние чтения
        </Link>
        <Link
          href="#resources"
          className="inline-flex items-center justify-center rounded-full border border-gold/40 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold transition hover:border-gold/60 hover:bg-gold/10"
        >
          Посмотреть ресурсы
        </Link>
      </motion.div>
      <div className="mt-12 grid gap-6 rounded-3xl bg-gradient-to-br from-gradientStart/90 via-white/80 to-gradientEnd/90 p-8 text-left shadow-inner">
        <p className="text-sm uppercase tracking-[0.45em] text-gold/80">Слово дня</p>
        <p className="verse-highlight rounded-3xl p-6 text-lg leading-relaxed text-grape/80">
          «Слово Твое — светильник ноге моей и свет стезе моей» — Псалтирь 118:105
        </p>
        <div className="flex flex-col gap-4 text-sm text-grape/60 sm:flex-row sm:items-center sm:justify-between">
          <span>Утреннее чтение • 12 минут созерцания</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-4 py-2 text-sage">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Голосовые медитации
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-4 py-2 text-sage">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Иллюстрации к стихам
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
