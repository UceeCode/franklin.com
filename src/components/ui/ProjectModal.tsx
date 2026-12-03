"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/portfolio";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-50 flex items-end justify-center bg-navy-deep/60 backdrop-blur-[2px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-xl bg-white shadow-2xl sm:rounded-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-white px-6 pb-5 pt-6 md:px-8">
              <div>
                <p className="text-sm font-medium text-navy-2">
                  {project.organisation}
                  <span className="text-muted"> / {project.categories.join(", ")}</span>
                </p>
                <h3 id="project-modal-title" className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-navy-deep md:text-3xl">
                  {project.name}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="-mr-2 -mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-paper hover:text-navy-deep"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div className="px-6 pb-8 pt-6 md:px-8">
              <p className="text-lg leading-relaxed text-ink">{project.summary}</p>

              <h4 className="mt-8 font-display text-lg font-bold text-navy-deep">Key contributions</h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-ink/90">
                    <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-navy" />
                    {h}
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 font-display text-lg font-bold text-navy-deep">Technologies</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-md bg-ice/60 px-2.5 py-1 text-sm text-navy">
                    {t}
                  </li>
                ))}
              </ul>

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-deep"
                >
                  <GitHubIcon />
                  View code on GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
