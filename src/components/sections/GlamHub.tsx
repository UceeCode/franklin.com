"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { glamhub } from "@/data/portfolio";
import type { FeatureStatus } from "@/data/portfolio";
import { cx } from "@/lib/cx";

const statusMeta: Record<FeatureStatus, { label: string; hint: string; className: string }> = {
  live: { label: "Live", hint: "On glamhub.cc now", className: "bg-ice text-navy-deep" },
  built: { label: "Built", hint: "In the codebase, in launch testing", className: "border border-ice/40 text-ice" },
  planned: { label: "Planned", hint: "Not built yet", className: "border border-dashed border-ice-dim/60 text-ice-dim" },
};

function StatusBadge({ status }: { status: FeatureStatus }) {
  const meta = statusMeta[status];
  return (
    <span className={cx("inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[0.7rem] font-medium leading-none", meta.className)}>
      {meta.label}
    </span>
  );
}

export function GlamHub() {
  const [shot, setShot] = useState(glamhub.screenshots[0]!.key);
  const [archOpen, setArchOpen] = useState(false);
  const current = glamhub.screenshots.find((s) => s.key === shot) ?? glamhub.screenshots[0]!;

  return (
    <section id="glamhub" aria-labelledby="glamhub-title" className="on-dark bg-navy py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Intro and product */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.14em] text-ice-dim">{glamhub.eyebrow}</p>
            <h2 id="glamhub-title" className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
              {glamhub.heading}
            </h2>
            {glamhub.intro.map((para) => (
              <p key={para} className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ice/85">
                {para}
              </p>
            ))}

            <div className="mt-8 flex gap-3 rounded-lg border border-line-dark bg-navy-deep/50 p-4">
              <span className="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-ice/60 [animation-duration:2.4s]" />
                <span className="relative size-2.5 rounded-full bg-ice" />
              </span>
              <p className="text-[0.95rem] leading-relaxed text-ice/90">{glamhub.status}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink
                tone="dark"
                href={glamhub.url}
                target="_blank"
                rel="noopener noreferrer"
                icon={<ArrowUpRight className="size-4" aria-hidden />}
              >
                Visit GlamHub
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
              <span className="inline-flex items-center gap-1.5 text-sm text-ice-dim">
                <Lock className="size-3.5" aria-hidden />
                Source code is private
              </span>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-ice-dim">Screenshots from the live site</p>
              <div role="group" aria-label="Screenshot size" className="inline-flex rounded-md border border-line-dark p-0.5">
                {glamhub.screenshots.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={shot === s.key}
                    onClick={() => setShot(s.key)}
                    className={cx(
                      "rounded px-3 py-1 text-sm font-medium transition-colors",
                      shot === s.key ? "bg-ice text-navy-deep" : "text-ice-dim hover:text-white",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={glamhub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 block overflow-hidden rounded-xl border border-line-dark bg-navy-deep shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition-colors hover:border-ice/40"
            >
              <span className="flex items-center gap-2 border-b border-line-dark px-4 py-2.5 text-xs text-ice-dim">
                <span className="rounded bg-navy px-2 py-1">{glamhub.urlLabel}</span>
                <span className="ml-auto inline-flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  Open site <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
                <span className="sr-only">Open GlamHub in a new tab</span>
              </span>
              <span className="relative block aspect-[2/1] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.key}
                    className="absolute inset-0 flex justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      width={current.width}
                      height={current.height}
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className={cx(
                        "transition-transform duration-500 group-hover:scale-[1.015]",
                        current.key === "mobile" ? "h-full w-auto" : "h-full w-full object-cover object-top",
                      )}
                    />
                  </motion.span>
                </AnimatePresence>
              </span>
            </a>
          </Reveal>
        </div>

        {/* What I've built */}
        <div className="mt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">What I&apos;ve built</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ice-dim" aria-label="Status key">
              {(Object.keys(statusMeta) as FeatureStatus[]).map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <StatusBadge status={s} />
                  {statusMeta[s].hint}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {glamhub.featureGroups.map((group, i) => (
              <Reveal key={group.name} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-lg border border-line-dark bg-navy-deep/40 p-6 transition-colors duration-200 hover:border-ice/35 hover:bg-navy-deep/70">
                  <h4 className="font-display text-lg font-bold">{group.name}</h4>
                  <ul className="mt-4 space-y-3.5">
                    {group.features.map((f) => (
                      <li key={f.text} className="flex items-start justify-between gap-3 text-[0.95rem] leading-snug">
                        <span className={f.status === "planned" ? "text-ice-dim" : "text-ice/90"}>{f.text}</span>
                        <StatusBadge status={f.status} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Ownership and architecture */}
        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">What I own</h3>
            <ul className="mt-6 space-y-3">
              {glamhub.ownership.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ice/90">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ice/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">Technology</h3>
            <dl className="mt-6 divide-y divide-line-dark border-y border-line-dark">
              {glamhub.stack.map((layer) => (
                <div key={layer.name} className="grid gap-3 py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="text-sm font-medium text-ice-dim sm:pt-1">{layer.name}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {layer.items.map((item) => (
                      <span key={item.name} className="rounded-md border border-line-dark bg-navy-deep/40 px-2.5 py-1 text-sm text-white">
                        {item.name}
                        {item.note ? <span className="text-ice-dim"> ({item.note})</span> : null}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              aria-expanded={archOpen}
              aria-controls="glamhub-architecture"
              onClick={() => setArchOpen((v) => !v)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ice underline decoration-ice/40 underline-offset-4 hover:decoration-ice"
            >
              {archOpen ? "Hide how the pieces connect" : "Show how the pieces connect"}
              <ChevronDown className={cx("size-4 transition-transform duration-200", archOpen && "rotate-180")} aria-hidden />
            </button>
            <AnimatePresence initial={false}>
              {archOpen ? (
                <motion.div
                  id="glamhub-architecture"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ol className="mt-5">
                    {glamhub.flow.map((row, i) => (
                      <li key={row.from} className="relative flex gap-4 pb-5 last:pb-0">
                        {i < glamhub.flow.length - 1 ? (
                          <span aria-hidden className="absolute left-[7px] top-5 h-[calc(100%-12px)] w-0.5 bg-ice/30" />
                        ) : null}
                        <span aria-hidden className="relative mt-1 size-4 shrink-0 rounded-full border-2 border-ice/80 bg-navy" />
                        <span>
                          <span className="block font-medium text-white">{row.from}</span>
                          <span className="block text-sm text-ice-dim">{row.via}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
