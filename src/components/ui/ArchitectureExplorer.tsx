"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ArchNode, ArchNodeId, TraceStep } from "@/data/portfolio";
import { cx } from "@/lib/cx";

const TRACE_MS = 2300;

/** Which nodes are wired together (checked against the GlamHub code). */
const EDGES: Array<[ArchNodeId, ArchNodeId]> = [
  ["customer", "api"],
  ["business", "api"],
  ["admin", "api"],
  ["api", "data"],
  ["api", "jobs"],
  ["api", "integrations"],
  ["jobs", "data"], // the BullMQ queue lives in Redis
];
const edgeKey = (a: ArchNodeId, b: ArchNodeId) => [a, b].sort().join("|");
const hasEdge = (a: ArchNodeId, b: ArchNodeId) => EDGES.some(([x, y]) => edgeKey(x, y) === edgeKey(a, b));

const TOP: ArchNodeId[] = ["customer", "business", "admin"];
const BOTTOM: ArchNodeId[] = ["data", "jobs", "integrations"];

export function ArchitectureExplorer({ nodes, trace, footnote }: { nodes: ArchNode[]; trace: TraceStep[]; footnote: string }) {
  const [selected, setSelected] = useState<ArchNodeId>("api");
  const [traceAt, setTraceAt] = useState<number | null>(null);
  const byId = (id: ArchNodeId) => nodes.find((n) => n.id === id)!;

  // Advance the booking trace; it stops on the last step.
  useEffect(() => {
    if (traceAt === null || traceAt >= trace.length - 1) return;
    const t = setTimeout(() => setTraceAt((i) => (i === null ? null : i + 1)), TRACE_MS);
    return () => clearTimeout(t);
  }, [traceAt, trace.length]);

  const tracing = traceAt !== null;
  const traceStep = tracing ? trace[traceAt] : undefined;
  const prevStep = tracing && traceAt > 0 ? trace[traceAt - 1] : undefined;

  // Active node(s) and connection(s)
  const activeNode: ArchNodeId = traceStep?.node ?? selected;
  const activeEdges = new Set<string>();
  if (traceStep) {
    if (prevStep) {
      activeEdges.add(
        hasEdge(prevStep.node, traceStep.node) ? edgeKey(prevStep.node, traceStep.node) : edgeKey("api", traceStep.node),
      );
    }
  } else {
    EDGES.filter(([a, b]) => a === selected || b === selected).forEach(([a, b]) => activeEdges.add(edgeKey(a, b)));
  }
  const visited = new Set(tracing ? trace.slice(0, traceAt + 1).map((t) => t.node) : []);

  const pick = (id: ArchNodeId) => {
    setTraceAt(null);
    setSelected(id);
  };

  const node = byId(activeNode);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Diagram */}
      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-line-dark bg-navy-deep/50 p-4 sm:p-6">
          <NodeRow ids={TOP} byId={byId} active={activeNode} visited={visited} onPick={pick} />
          <Connector ids={TOP} hub="api" activeEdges={activeEdges} />
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="col-start-2">
              <NodeButton node={byId("api")} active={activeNode === "api"} visited={visited.has("api")} onPick={pick} />
            </div>
          </div>
          <Connector ids={BOTTOM} hub="api" activeEdges={activeEdges} down />
          <div className="relative">
            <NodeRow ids={BOTTOM} byId={byId} active={activeNode} visited={visited} onPick={pick} />
            {/* data <-> jobs: the queue lives in Redis */}
            <span
              aria-hidden
              className={cx(
                "absolute left-[calc(33.333%-0.5rem)] top-1/2 h-0.5 w-2 -translate-y-1/2 sm:left-[calc(33.333%-0.75rem)] sm:w-3",
                activeEdges.has(edgeKey("jobs", "data")) ? "bg-ice" : "bg-ice/20",
              )}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line-dark pt-4">
            <p className="text-sm text-ice-dim">{tracing ? "Following one booking through the system" : "Select a part to see what it does"}</p>
            {tracing ? (
              <span className="flex gap-2">
                <button type="button" onClick={() => setTraceAt(0)} className="inline-flex items-center gap-1.5 rounded-md border border-line-dark px-3 py-1.5 text-sm font-medium text-ice hover:border-ice/60 hover:text-white">
                  <RotateCcw className="size-3.5" aria-hidden /> Replay
                </button>
                <button type="button" onClick={() => setTraceAt(null)} className="inline-flex items-center gap-1.5 rounded-md border border-line-dark px-3 py-1.5 text-sm font-medium text-ice hover:border-ice/60 hover:text-white">
                  <X className="size-3.5" aria-hidden /> Stop
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setTraceAt(0)} className="inline-flex items-center gap-1.5 rounded-md bg-ice px-3 py-1.5 text-sm font-medium text-navy-deep transition-colors hover:bg-white">
                <Play className="size-3.5" aria-hidden /> Trace a booking
              </button>
            )}
          </div>
        </div>
        <p className="mt-4 text-sm text-ice-dim">{footnote}</p>
      </div>

      {/* Details */}
      <div className="lg:col-span-5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {tracing ? (
            <motion.ol key="trace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="space-y-1">
              {trace.map((t, i) => {
                const state = i < traceAt ? "done" : i === traceAt ? "now" : "next";
                return (
                  <li
                    key={t.text}
                    className={cx(
                      "flex gap-3 rounded-lg px-3 py-3 transition-colors duration-300",
                      state === "now" && "bg-navy-deep/70",
                      state === "next" && "opacity-40",
                    )}
                  >
                    <span className={cx("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold", state === "next" ? "border border-ice/30 text-ice-dim" : "bg-ice text-navy-deep")}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ice-dim">{byId(t.node).name}</span>
                      <span className="mt-0.5 block leading-snug text-white">{t.text}</span>
                    </span>
                  </li>
                );
              })}
            </motion.ol>
          ) : (
            <motion.div key={node.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22 }}>
              <p className="text-sm text-ice-dim">{node.host}</p>
              <h4 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em]">{node.name}</h4>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology">
                {node.tech.map((t) => (
                  <li key={t} className="rounded-md border border-line-dark bg-navy-deep/40 px-2.5 py-1 text-sm text-white">
                    {t}
                  </li>
                ))}
              </ul>
              <h5 className="mt-6 text-sm font-medium text-ice-dim">What I built here</h5>
              <ul className="mt-3 space-y-2.5">
                {node.built.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-ice/90">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ice/60" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function NodeRow({
  ids,
  byId,
  active,
  visited,
  onPick,
}: {
  ids: ArchNodeId[];
  byId: (id: ArchNodeId) => ArchNode;
  active: ArchNodeId;
  visited: Set<ArchNodeId>;
  onPick: (id: ArchNodeId) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {ids.map((id) => (
        <NodeButton key={id} node={byId(id)} active={active === id} visited={visited.has(id)} onPick={onPick} />
      ))}
    </div>
  );
}

function NodeButton({ node, active, visited, onPick }: { node: ArchNode; active: boolean; visited: boolean; onPick: (id: ArchNodeId) => void }) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={() => onPick(node.id)}
      aria-pressed={active}
      className={cx(
        "relative flex h-full w-full flex-col items-center justify-center rounded-lg border px-1.5 py-3 text-center transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 sm:px-3",
        active ? "border-ice bg-ice text-navy-deep" : visited ? "border-ice/60 bg-navy text-white" : "border-line-dark bg-navy text-white hover:border-ice/50",
      )}
    >
      {active && !reduce ? (
        <motion.span
          aria-hidden
          className="absolute -inset-1 rounded-xl border border-ice/60"
          initial={{ opacity: 0.9, scale: 0.96 }}
          animate={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
      <span className="font-display text-[0.8rem] font-bold leading-tight sm:text-[0.95rem]">{node.name}</span>
      <span className={cx("mt-1 hidden text-xs leading-tight sm:block", active ? "text-navy-2" : "text-ice-dim")}>{node.host}</span>
    </button>
  );
}

/** Lines between a row of three and the API hub in the middle. Active lines carry flowing dashes. */
function Connector({
  ids,
  hub,
  activeEdges,
  down = false,
}: {
  ids: ArchNodeId[];
  hub: ArchNodeId;
  activeEdges: Set<string>;
  down?: boolean;
}) {
  const xs = [50, 150, 250];
  return (
    <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="block h-8 w-full sm:h-10" aria-hidden>
      {ids.map((id, i) => {
        const active = activeEdges.has(edgeKey(id, hub));
        const [x1, y1, x2, y2] = down ? [150, 0, xs[i]!, 40] : [xs[i]!, 0, 150, 40];
        return (
          <g key={id}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1.5} vectorEffect="non-scaling-stroke" style={{ stroke: "color-mix(in srgb, var(--color-ice) 22%, transparent)" }} />
            {active ? (
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={2}
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
                style={{ stroke: "var(--color-ice)", animation: "dash-flow 0.6s linear infinite" }}
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
