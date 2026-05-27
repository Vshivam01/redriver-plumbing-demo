"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Zap, ShieldCheck, MapPin } from "lucide-react";
import { site, type Stat } from "@/config/site";
import { Reveal, StaggerGroup, childRise } from "./Reveal";

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(stat.value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(stat.value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, stat.value]);

  const decimals = stat.decimals ?? 0;
  const display =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {stat.suffix ? (
        <span className="text-bolt">{stat.suffix}</span>
      ) : null}
    </span>
  );
}

const reasonIcons = [Zap, ShieldCheck, MapPin];

export function WhyUs() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 bg-smoke">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <Reveal as="div" className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.2em] text-ash font-semibold">
              02 / Why us
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase mt-3">
              Winnipeg trusts
              <br />
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute inset-x-[-0.06em] inset-y-[0.18em] bg-bolt -z-0 -skew-y-1"
                />
                <span className="relative">Redriver.</span>
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Stats */}
        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border-2 border-ink rounded-2xl overflow-hidden mb-14"
        >
          {site.stats.map((s) => (
            <motion.div
              key={s.label}
              variants={childRise}
              className="bg-paper p-6 sm:p-8 lg:p-10"
            >
              <div className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
                <CountUp stat={s} />
              </div>
              <div className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.18em] text-ash font-semibold">
                {s.label}
              </div>
            </motion.div>
          ))}
        </StaggerGroup>

        {/* Reasons */}
        <StaggerGroup
          stagger={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {site.whyReasons.map((r, i) => {
            const Icon = reasonIcons[i];
            return (
              <motion.div
                key={r.title}
                variants={childRise}
                className="bg-paper border-2 border-ink rounded-2xl p-6 sm:p-7 group hover:bg-ink hover:text-paper transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-bolt flex items-center justify-center mb-5 group-hover:rotate-[-6deg] transition-transform">
                  <Icon className="w-5 h-5 text-ink" strokeWidth={2.5} />
                </div>
                <h3 className="font-display text-xl uppercase">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash group-hover:text-paper/80 transition-colors">
                  {r.body}
                </p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
