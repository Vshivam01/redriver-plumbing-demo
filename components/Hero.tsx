"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/config/site";

export function Hero() {
  const reduce = useReducedMotion();

  const line = {
    hidden: { opacity: 0, y: 40 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 110,
        damping: 18,
        delay: 0.15 + i * 0.12,
      },
    }),
  };

  return (
    <section
      id="top"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* LEFT: copy */}
        <div className="lg:col-span-7 xl:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4 sm:mb-5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bolt opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bolt" />
            </span>
            <span className="text-ash">On call right now. Winnipeg, 24/7.</span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.92] uppercase">
            <motion.span
              custom={0}
              initial="hidden"
              animate="show"
              variants={line}
              className="block"
            >
              When the water
            </motion.span>
            <motion.span
              custom={1}
              initial="hidden"
              animate="show"
              variants={line}
              className="block"
            >
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute inset-x-[-0.08em] inset-y-[0.08em] bg-bolt -z-0"
                />
                <span className="relative z-10">won&apos;t&nbsp;wait,</span>
              </span>
            </motion.span>
            <motion.span
              custom={2}
              initial="hidden"
              animate="show"
              variants={line}
              className="block"
            >
              neither do we.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 120, damping: 20 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-ash leading-relaxed"
          >
            {site.subline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, type: "spring", stiffness: 120, damping: 20 }}
            className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href={site.phoneHref}
              className="pulse-ring group inline-flex items-center justify-center gap-2 rounded-full bg-bolt text-ink font-bold px-6 py-4 text-base sm:text-lg shadow-[0_8px_0_0_var(--ink)] hover:shadow-[0_4px_0_0_var(--ink)] hover:translate-y-1 active:translate-y-2 active:shadow-none transition-all"
            >
              <Phone className="w-5 h-5" strokeWidth={3} />
              Call {site.phoneDisplay}
            </a>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink text-ink font-bold px-6 py-4 text-base sm:text-lg hover:bg-ink hover:text-paper transition-colors"
            >
              See our services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="mt-8 grid grid-cols-3 max-w-md gap-4 sm:gap-6 border-t border-line pt-5"
          >
            {[
              { k: "12", l: "Years" },
              { k: "4,000+", l: "Jobs" },
              { k: "60min", l: "Response" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl sm:text-3xl leading-none">
                  {s.k}
                </dt>
                <dd className="mt-1 text-[11px] sm:text-xs uppercase tracking-widest text-ash">
                  {s.l}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* RIGHT: bold geometric mark */}
        <div className="lg:col-span-5 xl:col-span-5 relative h-[260px] sm:h-[380px] lg:h-[440px]">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 90, damping: 16 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className={reduce ? "" : "animate-floaty"}>
              <HeroMark />
            </div>
          </motion.div>

          {/* Floating chip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, type: "spring", stiffness: 110, damping: 18 }}
            className="absolute bottom-6 left-2 sm:left-6 bg-ink text-paper rounded-2xl px-4 py-3 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-bolt animate-pulse" />
              <div>
                <div className="text-[10px] uppercase tracking-widest text-paper/60">
                  Available now
                </div>
                <div className="text-sm font-semibold">Avg arrival 60 min</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 110, damping: 18 }}
            className="absolute top-4 right-2 sm:right-4 bg-paper border-2 border-ink rounded-2xl px-4 py-3"
          >
            <div className="text-[10px] uppercase tracking-widest text-ash">
              Rating
            </div>
            <div className="font-display text-2xl leading-none mt-1">
              4.9<span className="text-bolt">★</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroMark() {
  return (
    <svg
      viewBox="0 0 400 500"
      className="w-[220px] sm:w-[310px] lg:w-[380px] h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Yellow blob behind */}
      <path
        d="M210 30 C 320 110, 380 180, 360 290 C 340 410, 240 470, 160 460 C 70 448, 18 360, 30 250 C 42 140, 110 -30, 210 30 Z"
        fill="var(--bolt)"
      />
      {/* Black outlined water drop */}
      <path
        d="M200 90 C 250 170, 320 240, 320 320 A 120 120 0 1 1 80 320 C 80 240, 150 170, 200 90 Z"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      {/* Highlight */}
      <path
        d="M150 290 C 150 250, 180 230, 200 230"
        stroke="var(--ink)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Wrench corner mark */}
      <g transform="translate(60 380) rotate(-18)">
        <rect
          x="0"
          y="0"
          width="120"
          height="22"
          rx="6"
          fill="var(--ink)"
        />
        <circle cx="14" cy="11" r="6" fill="var(--bolt)" />
        <circle cx="106" cy="11" r="6" fill="var(--bolt)" />
      </g>
    </svg>
  );
}
