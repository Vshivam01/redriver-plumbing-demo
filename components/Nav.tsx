"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    setSolid(v > 40);
  });

  const links = [
    { href: "#services", label: "Services" },
    { href: "#area", label: "Service Area" },
    { href: "#reviews", label: "Reviews" },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 18, delay: 0.1 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        solid
          ? "bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/80 text-paper py-2 border-b border-white/5"
          : "bg-transparent text-ink py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 group" aria-label={site.name}>
          <span className="relative font-display text-xl sm:text-2xl tracking-tight leading-none">
            <span className="relative z-10">{site.shortName}</span>
            <span
              aria-hidden
              className="absolute -bottom-0.5 left-0 w-2.5 h-2.5 bg-bolt transition-all duration-300 group-hover:w-full group-hover:h-1"
            />
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "relative text-sm font-medium uppercase tracking-wider opacity-80 hover:opacity-100 transition",
                "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-bolt hover:after:w-full after:transition-all after:duration-300"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={site.phoneHref}
          className={cn(
            "inline-flex items-center gap-2 rounded-full bg-bolt text-ink font-bold text-sm sm:text-[15px] px-4 sm:px-5 py-2 sm:py-2.5",
            "hover:bg-bolt-deep transition-colors shadow-[0_6px_0_0_var(--ink)] hover:shadow-[0_3px_0_0_var(--ink)] hover:translate-y-[3px] active:translate-y-[6px] active:shadow-none transition-transform"
          )}
          aria-label={`Call ${site.phoneDisplay}`}
        >
          <Phone className="w-4 h-4" strokeWidth={3} />
          <span className="hidden sm:inline">Call {site.phoneDisplay}</span>
          <span className="sm:hidden">Call now</span>
        </a>
      </div>
    </motion.header>
  );
}
