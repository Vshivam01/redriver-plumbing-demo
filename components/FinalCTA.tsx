"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative bg-bolt text-ink overflow-hidden">
      {/* Diagonal slab edge */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 -left-10 w-72 h-72 rounded-full border-[3px] border-ink/10" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full border-[3px] border-ink/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <Reveal as="div">
          <span className="text-xs uppercase tracking-[0.2em] font-bold">
            05 / Don&apos;t wait
          </span>
        </Reveal>

        <Reveal as="h2" delay={0.05} className="font-display text-[clamp(2.75rem,9vw,8rem)] uppercase mt-4 leading-[0.92]">
          Got a leak?
          <br />
          Don&apos;t wait.
        </Reveal>

        <Reveal as="div" delay={0.15} className="mt-8 sm:mt-10">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-4 group"
            aria-label={`Call ${site.phoneDisplay}`}
          >
            <span className="relative flex h-4 w-4 shrink-0">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full bg-ink"
                animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-ink" />
            </span>
            <span className="font-display text-[clamp(2.25rem,7vw,5.5rem)] tel-underline leading-none">
              {site.phoneDisplay}
            </span>
            <Phone className="w-8 h-8 sm:w-12 sm:h-12 group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
          </a>
        </Reveal>

        <Reveal as="p" delay={0.25} className="mt-8 max-w-xl text-base sm:text-lg font-medium">
          {site.hours.emergency}. {site.hours.office}. Real people, on the line, every time.
        </Reveal>
      </div>
    </section>
  );
}
