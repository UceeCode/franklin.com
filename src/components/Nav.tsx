"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { cx } from "@/lib/cx";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const links = [
  { id: "impact", label: "Impact" },
  { id: "work", label: "Work" },
  { id: "glamhub", label: "Startup" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  // Highlight the section that crosses the middle band of the viewport.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const top = document.getElementById("top");
    const topObserver = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setActive(null);
    }, { rootMargin: "-45% 0px -50% 0px" });
    if (top) topObserver.observe(top);
    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-40 border-b border-line-dark/70 bg-navy-deep text-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-[-0.01em]" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <div className="flex items-center gap-1 md:gap-3">
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cx(
                    "relative block px-3 py-2 text-[0.95rem] transition-colors",
                    isActive ? "text-white" : "text-ice-dim hover:text-white",
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-ice"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

          <ThemeToggle />
          <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-ice hover:text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-line-dark/70 md:hidden"
          >
            <ul className="px-5 py-3">
              {links.map((link) => (
                <li key={link.id} className="border-b border-line-dark/50 last:border-0">
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cx(
                      "flex items-center justify-between py-3.5 font-display text-xl",
                      active === link.id ? "text-white" : "text-ice-dim",
                    )}
                  >
                    {link.label}
                    {active === link.id ? <span className="size-1.5 rounded-full bg-ice" aria-hidden /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-ice" style={{ scaleX: progress }} />
    </header>
  );
}
