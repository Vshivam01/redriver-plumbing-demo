"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { site } from "@/config/site";
import { Reveal, StaggerGroup, childRise } from "./Reveal";

export function Reviews() {
  return (
    <section id="reviews" className="relative py-20 sm:py-28 lg:py-32 bg-ink text-paper overflow-hidden">
      <div aria-hidden className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-bolt/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <Reveal as="div" className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.2em] text-bolt font-semibold">
              04 / Reviews
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] uppercase mt-3">
              Words from
              <br />
              the people we&apos;ve helped.
            </h2>
          </Reveal>
          <Reveal as="div" delay={0.1} className="lg:col-span-4 flex items-center gap-4 self-end">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-bolt text-bolt"
                  strokeWidth={2}
                />
              ))}
            </div>
            <div className="text-sm">
              <span className="font-display text-lg">4.9</span> avg, hundreds of reviews
            </div>
          </Reveal>
        </div>

        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {site.reviews.map((r) => (
            <motion.figure
              key={r.name + r.neighborhood}
              variants={childRise}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative bg-paper text-ink rounded-2xl p-6 sm:p-7 flex flex-col"
            >
              <Quote className="absolute top-4 right-4 w-6 h-6 text-bolt" strokeWidth={2.5} />
              <div className="flex mb-3">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-bolt text-bolt" strokeWidth={2} />
                ))}
              </div>
              <blockquote className="text-sm sm:text-[15px] leading-relaxed flex-1">
                {r.body}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-line">
                <div className="font-display uppercase">{r.name}</div>
                <div className="text-xs text-ash mt-0.5">{r.neighborhood}</div>
              </figcaption>
            </motion.figure>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
