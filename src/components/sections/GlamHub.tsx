import { ArrowUpRight, Lock } from "lucide-react";
import { ArchitectureExplorer } from "@/components/ui/ArchitectureExplorer";
import { ProductWalkthrough } from "@/components/ui/ProductWalkthrough";
import { Reveal } from "@/components/ui/Reveal";
import { glamhub } from "@/data/portfolio";
import type { FeatureStatus } from "@/data/portfolio";
import { cx } from "@/lib/cx";

const statusMeta: Record<FeatureStatus, { label: string; hint: string; className: string }> = {
  live: { label: "Live", hint: "On glamhub.cc now", className: "bg-ice text-navy-deep" },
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
  const header = (
    <>
      <p className="text-sm font-medium tracking-[0.14em] text-ice-dim">{glamhub.eyebrow}</p>
      <h2 id="glamhub-title" className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
        {glamhub.heading}
      </h2>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ice/85">{glamhub.intro}</p>
    </>
  );

  const footer = (
    <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ice-dim">
      <a
        href={glamhub.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-medium text-ice underline decoration-ice/40 underline-offset-4 hover:decoration-ice"
      >
        {glamhub.urlLabel}
        <ArrowUpRight className="size-3.5" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <span className="inline-flex items-center gap-1.5">
        <Lock className="size-3.5" aria-hidden />
        Source code is private
      </span>
    </p>
  );

  return (
    <section id="glamhub" aria-labelledby="glamhub-title" className="on-dark bg-navy py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ProductWalkthrough chapters={glamhub.walkthrough} header={header} footer={footer} />

        {/* What I've built */}
        <div className="mt-24">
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

        {/* Architecture, technology and ownership */}
        <div className="mt-24">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">How it&apos;s built</h3>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ice/85">
            Select a part to see its technology and what I built there, or follow one booking through the system.
          </p>
          <div className="mt-8">
            <ArchitectureExplorer
              nodes={glamhub.architecture.nodes}
              trace={glamhub.architecture.trace}
              footnote={glamhub.architecture.footnote}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
