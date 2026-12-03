"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectOrder, projects } from "@/data/portfolio";
import type { Category, Project } from "@/data/portfolio";
import { cx } from "@/lib/cx";

type Filter = "All" | Category;
const filters: Filter[] = ["All", "Backend", "AI", "Full-stack"];

export function Work() {
  const { role, skillFilter, setSkillFilter, openProjectId, openProject, closeProject } = usePortfolio();
  const [category, setCategory] = useState<Filter>("All");

  const ordered = useMemo(
    () => projectOrder[role].map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => !!p),
    [role],
  );

  const visible = ordered.filter(
    (p) => (category === "All" || p.categories.includes(category)) && (!skillFilter || p.stack.includes(skillFilter)),
  );

  const selectCategory = (f: Filter) => {
    setCategory(f);
    setSkillFilter(null);
  };

  const openedProject = projects.find((p) => p.id === openProjectId) ?? null;

  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="work-title"
          title="Selected work"
          lede={role === "ai" ? "AI projects first. Open any project for the details." : "Backend projects first. Open any project for the details."}
        >
          <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const count = f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;
              const selected = category === f && !skillFilter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectCategory(f)}
                  className={cx(
                    "rounded-md border px-3.5 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-ink hover:border-navy/40",
                  )}
                >
                  {f} <span className={cx("ml-1 tabular-nums", selected ? "text-ice-dim" : "text-muted")}>{count}</span>
                </button>
              );
            })}
          </div>
        </SectionHeading>

        <div aria-live="polite" className="empty:hidden">
          {skillFilter ? (
            <div className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-navy/20 bg-ice/50 px-4 py-3 text-[0.95rem]">
              <span>
                Showing {visible.length} {visible.length === 1 ? "project" : "projects"} that use{" "}
                <strong className="font-semibold text-navy-deep">{skillFilter}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSkillFilter(null)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-navy hover:bg-white"
              >
                <X className="size-4" aria-hidden />
                Clear filter
              </button>
            </div>
          ) : null}
        </div>

        <motion.ul layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={() => openProject(project.id)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={openedProject} onClose={closeProject} />
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      id={`project-${project.id}`}
      onClick={onOpen}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      aria-haspopup="dialog"
      className="group relative isolate flex h-full w-full flex-col overflow-hidden rounded-lg border border-line bg-white p-6 text-left shadow-[0_1px_2px_rgba(16,42,67,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-[0_12px_32px_-16px_rgba(16,42,67,0.28)] md:p-7"
    >
      {/* soft light that follows the pointer */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),rgba(220,232,245,0.75),transparent_65%)]"
      />
      <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="text-sm font-medium text-navy-2">{project.organisation}</span>
        <span className="flex gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="rounded bg-ice/70 px-2 py-0.5 text-xs font-medium text-navy">
              {c}
            </span>
          ))}
        </span>
      </span>
      <span className="mt-4 block font-display text-[1.4rem] font-bold leading-tight tracking-[-0.02em] text-navy-deep">
        {project.name}
      </span>
      <span className="mt-3 block leading-relaxed text-muted">{project.summary}</span>
      <span className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span key={t} className="rounded border border-line px-2 py-1 text-xs text-ink/80">
            {t}
          </span>
        ))}
      </span>
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-navy">
        View details
        <ArrowUpRight
          className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </button>
  );
}
