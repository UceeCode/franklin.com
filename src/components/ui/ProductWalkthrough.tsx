"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { WalkChapter } from "@/data/portfolio";
import { cx } from "@/lib/cx";

const SCREEN_HEIGHT = 1298; // a 600px-wide image at the phone's 390:844 ratio
const STEP_MS = 3400;
const TALL_STEP_MS = 7000;

/**
 * A phone that plays through real GlamHub screens, chapter by chapter.
 * Autoplays while in view; pauses on hover, focus or the pause button. Reduced motion: manual only.
 */
export function ProductWalkthrough({ chapters, header, footer }: { chapters: WalkChapter[]; header: ReactNode; footer?: ReactNode }) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const [pos, setPos] = useState({ c: 0, s: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const chapter = chapters[pos.c]!;
  const step = chapter.steps[pos.s]!;
  const next = chapter.steps[pos.s + 1] ?? chapters[(pos.c + 1) % chapters.length]!.steps[0]!;
  const playing = !reduce && !userPaused && !hovered && inView;
  const duration = step.tall ? TALL_STEP_MS : STEP_MS;
  const key = `${pos.c}-${pos.s}`;

  const advance = (dir: 1 | -1) =>
    setPos(({ c, s }) => {
      const steps = chapters[c]!.steps;
      if (dir === 1) return s + 1 < steps.length ? { c, s: s + 1 } : { c: (c + 1) % chapters.length, s: 0 };
      if (s > 0) return { c, s: s - 1 };
      const pc = (c - 1 + chapters.length) % chapters.length;
      return { c: pc, s: chapters[pc]!.steps.length - 1 };
    });

  const playState = { animationPlayState: playing ? "running" : "paused" } as const;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-5">
        {header}

        {/* Chapters */}
        <div role="group" aria-label="GlamHub journeys" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
          {chapters.map((ch, i) => {
            const active = i === pos.c;
            return (
              <button
                key={ch.id}
                type="button"
                aria-pressed={active}
                aria-controls="walkthrough-stage"
                onClick={() => setPos({ c: i, s: 0 })}
                className={cx(
                  "group shrink-0 rounded-lg border px-4 py-3 text-left transition-colors lg:flex lg:items-center lg:gap-4",
                  active ? "border-ice/50 bg-navy-deep/70" : "border-transparent hover:border-line-dark hover:bg-navy-deep/30",
                )}
              >
                <span className={cx("block whitespace-nowrap font-display text-base font-bold lg:w-40", active ? "text-white" : "text-ice-dim group-hover:text-white")}>
                  {ch.name}
                </span>
                <span className="hidden flex-1 text-sm text-ice-dim lg:block">{ch.summary}</span>
                {/* step progress for the active chapter */}
                <span className={cx("mt-2 flex gap-1 lg:mt-0 lg:w-20", !active && "opacity-0")} aria-hidden>
                  {ch.steps.map((st, j) => (
                    <span key={st.src} className="relative h-0.5 flex-1 overflow-hidden rounded bg-ice/20">
                      {active && j < pos.s ? <span className="absolute inset-0 bg-ice" /> : null}
                      {active && j === pos.s ? (
                        <span
                          key={key}
                          className="absolute inset-0 origin-left bg-ice"
                          style={reduce ? { transform: "scaleX(1)" } : { animation: `walk-progress ${duration}ms linear forwards`, ...playState }}
                        />
                      ) : null}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
        {footer}
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        id="walkthrough-stage"
        role="region"
        aria-label={`${chapter.name}: step ${pos.s + 1} of ${chapter.steps.length}`}
        className="relative flex min-w-0 flex-col items-center gap-6 rounded-2xl border border-line-dark bg-navy-deep/50 px-5 py-8 sm:flex-row sm:items-center sm:justify-center sm:gap-10 lg:col-span-7"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        {/* Phone */}
        <div className="relative w-[248px] shrink-0 rounded-[2.6rem] bg-[#050e18] p-[9px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/10 sm:w-[268px]">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[2.05rem] bg-white">
            <AnimatePresence initial={false}>
              <motion.div
                key={key}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={step.src}
                  alt={`GlamHub ${chapter.name.toLowerCase()}: ${step.title}. ${step.caption}`}
                  width={600}
                  height={step.height}
                  sizes="270px"
                  className="block h-auto w-full"
                  style={
                    step.tall && !reduce
                      ? ({
                          "--scroll-to": `-${((1 - SCREEN_HEIGHT / step.height) * 100).toFixed(2)}%`,
                          animation: `walk-scroll ${duration}ms ease-in-out forwards`,
                          ...playState,
                        } as React.CSSProperties)
                      : undefined
                  }
                />
              </motion.div>
            </AnimatePresence>
            {/* step timer: when the progress animation ends, move on */}
            {!reduce ? (
              <span
                key={`t-${key}`}
                aria-hidden
                className="pointer-events-none absolute h-px w-px opacity-0"
                style={{ animation: `walk-progress ${duration}ms linear forwards`, ...playState }}
                onAnimationEnd={() => advance(1)}
              />
            ) : null}
          </div>
          {/* warm the next screen */}
          <Image src={next.src} alt="" width={600} height={next.height} sizes="270px" loading="eager" className="pointer-events-none absolute h-px w-px opacity-0" aria-hidden />
        </div>

        {/* Caption and controls */}
        <div className="w-full max-w-[17rem] text-center sm:text-left">
          <p className="text-sm text-ice-dim">
            {chapter.name}, step {pos.s + 1} of {chapter.steps.length}
          </p>
          <div className="relative mt-2 min-h-[7.5rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={key} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22 }}>
                <p className="font-display text-xl font-bold leading-tight">{step.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ice/85">{step.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 sm:justify-start">
            <button type="button" onClick={() => advance(-1)} aria-label="Previous screen" className="inline-flex size-10 items-center justify-center rounded-md border border-line-dark text-ice transition-colors hover:border-ice/60 hover:text-white">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            {!reduce ? (
              <button
                type="button"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? "Play walkthrough" : "Pause walkthrough"}
                className="inline-flex size-10 items-center justify-center rounded-md border border-line-dark text-ice transition-colors hover:border-ice/60 hover:text-white"
              >
                {userPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
            ) : null}
            <button type="button" onClick={() => advance(1)} aria-label="Next screen" className="inline-flex size-10 items-center justify-center rounded-md border border-line-dark text-ice transition-colors hover:border-ice/60 hover:text-white">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
          <p className="mt-5 text-xs text-ice-dim">Real GlamHub screens, shown with sample data.</p>
        </div>
      </div>
    </div>
  );
}
