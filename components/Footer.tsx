"use client";

import { Phone, Clock, MapPin, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="relative inline-block">
              <span className="font-display text-3xl sm:text-4xl uppercase tracking-tight">
                {site.shortName}
              </span>
              <span aria-hidden className="absolute -bottom-1 left-0 w-4 h-1.5 bg-bolt" />
            </div>
            <p className="mt-5 max-w-sm text-paper/70 leading-relaxed text-sm">
              {site.about}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-bolt font-semibold">
              <ShieldCheck className="w-4 h-4" strokeWidth={2.5} />
              {site.licenseNo}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-paper/60 font-semibold mb-4">
              Reach us
            </h4>
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 text-lg font-bold hover:text-bolt transition-colors"
            >
              <Phone className="w-5 h-5" strokeWidth={2.5} />
              {site.phoneDisplay}
            </a>
            <div className="mt-4 flex items-start gap-3 text-sm text-paper/70">
              <Clock className="w-4 h-4 mt-1 shrink-0" strokeWidth={2.5} />
              <div>
                <div>{site.hours.emergency}</div>
                <div>{site.hours.office}</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-paper/60 font-semibold mb-4">
              Service area
            </h4>
            <div className="flex items-start gap-3 text-sm text-paper/70">
              <MapPin className="w-4 h-4 mt-1 shrink-0" strokeWidth={2.5} />
              <p>
                {site.neighborhoods.slice(0, 8).join(" · ")} and surrounding Winnipeg.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-paper/50">
          <div>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
          <div>
            Site by{" "}
            <a
              href="#"
              className="text-paper/80 hover:text-bolt transition-colors"
            >
              Northlight
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
