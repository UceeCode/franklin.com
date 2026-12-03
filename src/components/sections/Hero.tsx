"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, CircleCheck, Download, Mail, Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { ButtonLink } from "@/components/ui/Button";
import { heroFlows, profile, roles } from "@/data/portfolio";
import type { FlowStep, PathStep, Role } from "@/data/portfolio";
import { cx } from "@/lib/cx";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { role, setRole } = usePortfolio();
  const content = roles[role];

  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative bg-navy-deep text-white">
      {/* Fine engineering grid: quiet texture, fades out toward the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-ice)_7%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-ice)_7%,transparent)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <RoleSwitcher role={role} onChange={setRole} />

          <h1 id="hero-title" className="mt-9">
            <span className="block font-display text-2xl font-medium tracking-[-0.02em] text-ice">{profile.name}</span>
            <span className="relative mt-4 block min-h-[3.3em] sm:min-h-[2.2em]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={role}
                  className="block font-display text-[2.4rem] font-bold leading-[1.04] tracking-[-0.03em] text-balance sm:text-[3.4rem] lg:text-[3.9rem]"
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  transition={{ staggerChildren: 0.045 }}
                >
                  {content.headline.split(" ").map((word, i) => (
                    <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <motion.span
                        className="inline-block"
                        variants={{
                          hidden: { y: "105%" },
                          show: { y: 0, transition: { duration: 0.5, ease } },
                          exit: { opacity: 0, transition: { duration: 0.15 } },
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  )).flatMap((el, i) => (i === 0 ? [el] : [" ", el]))}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={role}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ice/85 md:text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {content.description}
            </motion.p>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink tone="dark" href="#work" icon={<ArrowDown className="size-4" aria-hidden />}>
              View my work
            </ButtonLink>
            <ButtonLink
              tone="dark"
              variant="secondary"
              href={content.resume}
              download
              icon={<Download className="size-4" aria-hidden />}
              aria-label={`Download ${content.resumeLabel} (PDF)`}
            >
              Download resume
            </ButtonLink>
            <ButtonLink
              tone="dark"
              variant="secondary"
              href={`mailto:${profile.email}`}
              icon={<Mail className="size-4" aria-hidden />}
            >
              Email me
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-14">
          <FlowDiagram role={role} />
        </div>
      </div>
    </section>
  );
}

function RoleSwitcher({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  const options: Role[] = ["software", "ai"];
  return (
    <div role="group" aria-label="Show my profile as" className="inline-flex rounded-lg border border-line-dark bg-navy/60 p-1">
      {options.map((option) => {
        const selected = option === role;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={cx(
              "relative rounded-md px-4 py-2 text-[0.95rem] font-medium transition-colors duration-200",
              selected ? "text-navy-deep" : "text-ice-dim hover:text-white",
            )}
          >
            {selected ? (
              <motion.span
                layoutId="role-pill"
                className="absolute inset-0 rounded-md bg-ice"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            ) : null}
            <span className="relative">{roles[option].label}</span>
          </button>
        );
      })}
    </div>
  );
}

const STEP_GAP = 0.42; // seconds between nodes as the request travels

/** An interactive request path through a real system. Visitors pick a scenario and watch it run. */
function FlowDiagram({ role }: { role: Role }) {
  const { openProject } = usePortfolio();
  const reduce = useReducedMotion();
  const flow = heroFlows[role];
  const [pick, setPick] = useState<{ role: Role; index: number; run: number }>({ role, index: 0, run: 0 });
  // A role change resets to that role's first scenario.
  const current = pick.role === role ? pick : { role, index: 0, run: 0 };
  const scenario = flow.scenarios[current.index] ?? flow.scenarios[0]!;
  const runKey = `${role}-${current.index}-${current.run}`;
  const gap = reduce ? 0 : STEP_GAP;

  const order = new Map(scenario.path.map((p, k) => [p.step, k]));
  const firstStep = scenario.path[0]!.step;
  const lastStep = scenario.path[scenario.path.length - 1]!.step;

  return (
    <figure className="rounded-xl border border-line-dark bg-navy/70 p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-7">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-line-dark pb-4">
        <span>
          <span className="block text-sm text-ice-dim">Try it: send a request through</span>
          <span className="mt-0.5 block font-display text-xl font-bold tracking-[-0.02em]">{flow.title}</span>
        </span>
        <button
          type="button"
          onClick={() => openProject(flow.projectId)}
          className="shrink-0 text-sm text-ice underline decoration-ice/40 underline-offset-4 transition-colors hover:decoration-ice"
        >
          Project details
        </button>
      </figcaption>

      <div role="group" aria-label="Choose a scenario" className="mt-5 flex flex-wrap gap-2">
        {flow.scenarios.map((s, i) => {
          const selected = i === current.index;
          return (
            <button
              key={s.label}
              type="button"
              aria-pressed={selected}
              onClick={() => setPick({ role, index: i, run: current.run + 1 })}
              className={cx(
                "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                selected ? "border-ice bg-ice text-navy-deep" : "border-line-dark text-ice-dim hover:border-ice/60 hover:text-white",
              )}
            >
              {selected ? <RotateCcw className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
              {s.label}
            </button>
          );
        })}
      </div>

      <ol key={runKey} className="relative mt-6 min-h-[18rem]">
        {flow.steps.map((step, i) => {
          const k = order.get(i);
          // The rail below node i fills when the request travels past it.
          const leftFrom = scenario.path.findLast((p) => p.step <= i);
          const railActive = i >= firstStep && i < lastStep;
          return (
            <FlowNode
              key={step.label}
              step={step}
              entry={k === undefined ? undefined : scenario.path[k]}
              at={(k ?? 0) * gap}
              last={i === flow.steps.length - 1}
              railActive={railActive}
              railFailed={leftFrom?.status === "fail"}
              railAt={(leftFrom ? order.get(leftFrom.step) ?? 0 : 0) * gap}
              railDuration={gap}
            />
          );
        })}
      </ol>

      <div aria-live="polite" className="mt-2 min-h-[3.5rem] border-t border-line-dark pt-4">
        <motion.p
          key={runKey}
          className="flex gap-2.5 text-[0.95rem] leading-relaxed text-ice/90"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : scenario.path.length * gap, duration: 0.3 }}
        >
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-ice" aria-hidden />
          {scenario.result}
        </motion.p>
      </div>
    </figure>
  );
}

function FlowNode({
  step,
  entry,
  at,
  last,
  railActive,
  railFailed,
  railAt,
  railDuration,
}: {
  step: FlowStep;
  entry: PathStep | undefined;
  at: number;
  last: boolean;
  railActive: boolean;
  railFailed: boolean;
  railAt: number;
  railDuration: number;
}) {
  const status = entry?.status;
  const visited = entry !== undefined;
  const warn = status === "fail" || status === "stop";

  return (
    <li className="relative flex gap-4 pb-5 last:pb-0">
      {!last ? (
        <span aria-hidden className="absolute left-[7px] top-5 w-0.5" style={{ height: "calc(100% - 12px)" }}>
          <span className="absolute inset-0 bg-ice/12" />
          {railActive ? (
            <motion.span
              className={cx("absolute inset-0 origin-top", railFailed ? "border-l-2 border-dashed border-amber" : "bg-ice/70")}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: railAt + 0.15, duration: railDuration, ease: "easeInOut" }}
            />
          ) : null}
        </span>
      ) : null}

      <motion.span
        aria-hidden
        className="relative mt-1 size-4 shrink-0 rounded-full border-2"
        initial={{ borderColor: "color-mix(in srgb, var(--color-ice) 25%, transparent)", backgroundColor: "var(--color-navy-deep)" }}
        animate={
          visited
            ? {
                borderColor: warn ? "var(--color-amber)" : "var(--color-ice)",
                backgroundColor: warn ? "var(--color-navy-deep)" : "var(--color-ice)",
              }
            : {}
        }
        transition={{ delay: at, duration: 0.2 }}
      >
        {visited ? (
          <motion.span
            className={cx("absolute -inset-1.5 rounded-full border", warn ? "border-amber" : "border-ice")}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.5, 1.9] }}
            transition={{ delay: at, duration: 0.7 }}
          />
        ) : null}
        {warn ? (
          <motion.span
            className="absolute inset-[3px] rounded-full bg-amber"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: at }}
          />
        ) : null}
      </motion.span>

      <motion.span
        className="min-w-0"
        initial={{ opacity: 0.45 }}
        animate={{ opacity: visited ? 1 : 0.4 }}
        transition={{ delay: visited ? at : 0, duration: 0.25 }}
      >
        <span className={cx("block font-medium", status === "fail" ? "text-ice-dim line-through decoration-amber/80" : "text-white")}>
          {step.label}
        </span>
        <span className={cx("block text-sm", warn ? "text-amber" : "text-ice-dim")}>
          {status === "fail" ? <span className="sr-only">Failed: </span> : null}
          {status === "stop" ? <span className="sr-only">Stopped: </span> : null}
          {!visited ? <span className="sr-only">Not used: </span> : null}
          {entry?.note ?? step.detail}
        </span>
      </motion.span>
    </li>
  );
}
