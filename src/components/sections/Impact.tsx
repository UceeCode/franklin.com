"use client";

import { animate, useReducedMotion } from "framer-motion";
import { ArrowRightLeft, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { impact, projects } from "@/data/portfolio";
import type { Stat } from "@/data/portfolio";

const format = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * Server HTML always holds the final number (good for crawlers and no-JS).
 * If the stat starts below the fold, it resets to 0 and counts up once when it scrolls in.
 */
function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.textContent = "0";
    let controls: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        controls = animate(0, stat.value, {
          duration: 1.4,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => {
            el.textContent = format(v);
          },
        });
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
      el.textContent = format(stat.value);
    };
  }, [reduce, stat.value]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>{format(stat.value)}</span>
      {stat.suffix}
    </span>
  );
}

export function Impact() {
  const { openProject } = usePortfolio();
  return (
    <section id="impact" aria-labelledby="impact-title" className="border-b border-line bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="impact-title" title="Impact" lede="Results from production systems I built or led." />

        <Reveal>
          {/* 1px gaps over a tinted background draw the dividers at every breakpoint */}
          <ul className="grid gap-px border-y border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {impact.stats.map((stat) => (
              <li key={stat.label} className="group relative flex flex-col bg-paper py-8 transition-colors hover:bg-white sm:px-6 lg:py-10">
                <p className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-navy transition-transform duration-300 group-hover:-translate-y-1 lg:text-[4rem]">
                  <Counter stat={stat} />
                </p>
                <p className="mt-4 max-w-[26ch] text-[0.95rem] leading-snug text-muted">{stat.label}</p>
                <span className="h-5" aria-hidden />
                <button
                  type="button"
                  onClick={() => openProject(stat.projectId)}
                  aria-label={`Open project: ${projects.find((p) => p.id === stat.projectId)?.name}`}
                  className="mt-auto self-start text-left text-sm font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:decoration-navy"
                >
                  {projects.find((p) => p.id === stat.projectId)?.name}
                  <ArrowUpRight className="ml-1 inline size-3.5 align-[-2px]" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 flex items-start gap-4 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-navy-deep md:text-3xl">
            <span className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-navy text-ice md:size-10">
              <ArrowRightLeft className="size-5" aria-hidden />
            </span>
            {impact.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
