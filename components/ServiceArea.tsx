"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { Reveal, StaggerGroup, childRise } from "./Reveal";

export function ServiceArea() {
  return (
    <section id="area" className="relative py-20 sm:py-28 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16">
          <Reveal as="div" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-ash font-semibold">
              03 / Coverage
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase mt-3">
              We cover all of
              <br />
              Winnipeg.
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.1} className="lg:col-span-5 text-ash text-base sm:text-lg leading-relaxed self-end">
            City core to the suburbs, river to river. If you&apos;re in Winnipeg
            or close to it, we&apos;re your crew.
          </Reveal>
        </div>

        <StaggerGroup
          stagger={0.04}
          className="flex flex-wrap gap-3"
        >
          {site.neighborhoods.map((n) => (
            <motion.span
              key={n}
              variants={childRise}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base font-semibold cursor-default hover:bg-bolt hover:border-bolt transition-colors"
            >
              <MapPin className="w-4 h-4 opacity-70 group-hover:opacity-100" strokeWidth={2.5} />
              {n}
            </motion.span>
          ))}
        </StaggerGroup>

        <Reveal as="p" delay={0.15} className="mt-10 text-sm text-ash">
          Not sure if we serve your area?{" "}
          <a href={site.phoneHref} className="text-ink font-semibold underline underline-offset-4 decoration-bolt decoration-4 hover:decoration-ink transition-colors">
            Call us, we&apos;ll tell you straight.
          </a>
        </Reveal>
      </div>
    </section>
  );
}
