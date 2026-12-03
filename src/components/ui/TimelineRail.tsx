"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

/** Wraps the experience list; the rail fills as the visitor scrolls through it. */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-navy/15 md:left-[calc(25%+5px)]">
        <motion.span className="absolute inset-0 origin-top bg-navy" style={{ scaleY: fill }} />
      </span>
      {children}
    </div>
  );
}
