"use client";

import { site } from "@/config/site";

export function TrustStrip() {
  const items = site.trustMarquee;
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="bg-ink text-bolt border-y border-bolt/20 overflow-hidden">
      <div className="flex items-center py-4">
        <div className="animate-marquee flex shrink-0 gap-12 whitespace-nowrap pr-12">
          {row.map((t, i) => (
            <span
              key={i}
              className="font-display text-xl sm:text-2xl uppercase tracking-tight flex items-center gap-12"
            >
              {t}
              <span aria-hidden className="w-3 h-3 rounded-full bg-bolt" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
