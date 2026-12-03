import type { ReactNode } from "react";

/** Section title with an optional one-line lede. Kept identical across sections. */
export function SectionHeading({ id, title, lede, children }: { id: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="font-display text-4xl font-bold tracking-[-0.03em] text-navy-deep md:text-5xl">
          {title}
        </h2>
        {lede ? <p className="mt-3 text-lg leading-relaxed text-muted">{lede}</p> : null}
      </div>
      {children}
    </div>
  );
}
