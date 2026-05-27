"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";

export function MobileCallBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    setShow(v > 320);
  });

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: show ? 0 : 100, opacity: show ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <a
        href={site.phoneHref}
        className="flex items-center justify-center gap-2 bg-bolt text-ink rounded-full py-4 font-bold text-base shadow-[0_10px_30px_rgba(0,0,0,0.25)] active:scale-[0.98] transition-transform"
        aria-label={`Call ${site.phoneDisplay}`}
      >
        <Phone className="w-5 h-5" strokeWidth={3} />
        Call {site.phoneDisplay}
      </a>
    </motion.div>
  );
}
