"use client";

import { motion } from "framer-motion";
import {
  Siren,
  Wrench,
  Flame,
  ShowerHead,
  Waves,
  ScanSearch,
  Thermometer,
  ArrowUpRight,
} from "lucide-react";
import { site, type Service } from "@/config/site";
import { Reveal, StaggerGroup, childRise } from "./Reveal";

const iconMap = {
  Siren,
  Wrench,
  Flame,
  ShowerHead,
  Waves,
  ScanSearch,
  Thermometer,
} as const;

export function Services() {
  return (
    <section id="services" className="relative pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-24 lg:pb-28 bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
          <Reveal as="div" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-ash font-semibold">
              01 / Services
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase mt-3">
              What we fix.
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.1} className="lg:col-span-5 text-ash text-base sm:text-lg leading-relaxed">
            From a slow drain at midnight to a furnace that quit in January.
            One number, one crew, every job.
          </Reveal>
        </div>

        <StaggerGroup
          stagger={0.06}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {site.services.map((s, idx) => (
            <ServiceCard key={s.title} service={s} index={idx} />
          ))}
          {/* Final CTA card */}
          <motion.a
            variants={childRise}
            href={site.phoneHref}
            className="group relative bg-ink text-paper rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[220px] overflow-hidden"
          >
            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-bolt/20 group-hover:bg-bolt/40 transition-colors" />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.2em] text-bolt font-bold">
                Don&apos;t see it?
              </div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase mt-3 leading-tight">
                If it&apos;s plumbing or heating, we handle it.
              </h3>
            </div>
            <div className="relative mt-6 inline-flex items-center gap-2 font-bold">
              Call {site.phoneDisplay}
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.a>
        </StaggerGroup>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon];
  const num = String(index + 1).padStart(2, "0");
  return (
    <motion.article
      variants={childRise}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative bg-paper border-2 border-ink rounded-2xl p-6 sm:p-7 min-h-[220px] flex flex-col justify-between overflow-hidden hover:border-bolt transition-colors"
    >
      {/* Accent sweep */}
      <span
        aria-hidden
        className="absolute inset-x-0 -bottom-1 h-0 bg-bolt transition-all duration-300 group-hover:h-2"
      />
      <span
        aria-hidden
        className="absolute -top-px -left-px text-[10px] font-bold tracking-widest bg-ink text-paper px-2 py-1 rounded-br-lg"
      >
        {num}
      </span>

      <div className="flex items-start justify-between gap-4">
        <motion.div
          whileHover={{ scale: 1.1, rotate: -6 }}
          transition={{ type: "spring", stiffness: 220, damping: 12 }}
          className="w-12 h-12 rounded-xl bg-smoke flex items-center justify-center group-hover:bg-bolt transition-colors mt-2"
        >
          <Icon className="w-6 h-6" strokeWidth={2.25} />
        </motion.div>
        <ArrowUpRight className="w-5 h-5 text-ash opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-xl sm:text-[1.35rem] uppercase leading-tight">
          {service.title}
        </h3>
        <p className="mt-2 text-sm text-ash leading-relaxed">{service.desc}</p>
      </div>
    </motion.article>
  );
}
