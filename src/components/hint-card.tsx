"use client";

import {
  CircleCheckIcon,
  ExternalLinkIcon,
  LightbulbIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useState } from "react";
import { MessageResponse } from "@/components/ai-elements/message";
import { cn } from "@/lib/utils";

type Source = { title: string; heading: string; url: string };

type Props = {
  fromArticles: boolean;
  hint1: string;
  hint2: string;
  hint3: string;
  solution: string;
  sources: Source[];
};

// Small rounded links to the cp-algorithms sections that were used
export function SourceChips({
  label,
  sources,
}: {
  label: string;
  sources: Source[];
}) {
  // One search can return several chunks of the same section: show each section once
  const unique = sources.filter(
    (s, n, all) =>
      all.findIndex((x) => x.url === s.url && x.heading === s.heading) === n,
  );

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="font-mono text-[11px] text-ink-soft">{label}:</span>
      {unique.map((source) => (
        <a
          key={source.url + source.heading}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          title={`${source.title} > ${source.heading}`}
          className="inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="truncate">
            {source.title}{" "}
            <span aria-hidden="true" className="text-muted-foreground">
              ›
            </span>{" "}
            {source.heading}
          </span>
          <ExternalLinkIcon
            aria-hidden="true"
            className="size-3 shrink-0 opacity-65"
          />
        </a>
      ))}
    </div>
  );
}

// Shows Hint 1 first. Each click reveals one more level.
export function HintCard({
  fromArticles,
  hint1,
  hint2,
  hint3,
  solution,
  sources,
}: Props) {
  // How many levels are visible: 1 = only Hint 1, 4 = everything
  const [shown, setShown] = useState(1);

  const hints = [
    { label: "Hint 1", text: hint1 },
    { label: "Hint 2", text: hint2 },
    { label: "Hint 3", text: hint3 },
  ];
  const solutionShown = shown === 4;

  return (
    <div className="paper-shadow overflow-hidden rounded-sm border border-border bg-card text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/45 px-4 py-2.5">
        <span className="flex items-center gap-2 font-sans text-sm font-semibold text-foreground">
          <LightbulbIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-ink-soft"
          />
          Step-by-step hints
        </span>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {Math.min(shown, 3)} of 3 hints{solutionShown ? " · solution" : ""}
        </span>
      </div>
      {!fromArticles && (
        <div className="mx-4 mt-4 flex items-start gap-2 rounded-sm border border-dashed border-foreground/30 bg-sticky-note px-3 py-2.5 text-sm text-foreground">
          <TriangleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-ink-soft"
          />
          <p>
            No article in my library covers this. These hints are from general
            knowledge, so double-check them.
          </p>
        </div>
      )}
      <ol className="px-4 pt-4">
        {hints.map(({ label, text }, i) => {
          const visible = i < shown;
          const isLast = i === hints.length - 1;
          return (
            <li key={label} className="relative flex gap-3 pb-3.5">
              {/* The line joining this step to the next */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-7 bottom-0 left-3 w-px -translate-x-1/2 border-l border-dashed border-border"
                />
              )}
              <span
                className={cn(
                  "relative z-[1] flex size-6 shrink-0 items-center justify-center rounded-sm border font-mono text-xs font-semibold tabular-nums",
                  visible
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground",
                )}
              >
                {i + 1}
              </span>
              <div
                className={cn(
                  "min-w-0 flex-1 rounded-sm px-3.5 py-2.5",
                  visible
                    ? "border border-border bg-sticky-note text-foreground"
                    : "border border-dashed border-border bg-sticky-note-locked text-muted-foreground",
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-hand text-[1.25rem] leading-none font-semibold",
                        visible ? "text-foreground" : "text-ink-soft",
                      )}
                    >
                      {label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[11px] font-medium uppercase tracking-[0.05em]",
                        visible ? "text-ink-soft" : "text-muted-foreground",
                      )}
                    >
                      {label}
                    </span>
                  </p>
                  {visible && (
                    <span className="font-mono text-[10px] tabular-nums text-ink-soft">
                      Step {i + 1}/3
                    </span>
                  )}
                </div>
                {visible ? (
                  <div className="mt-1.5 text-sm text-foreground">
                    <MessageResponse>{text}</MessageResponse>
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Hidden: try on your own first
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {solutionShown && (
        <div className="mx-4 mb-4 rounded-sm border border-verdict-ok/40 bg-verdict-ok-bg p-4 text-foreground">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-verdict-ok">
              <CircleCheckIcon aria-hidden="true" className="size-4" />
              Solution
            </p>
            <span className="rounded-sm border border-verdict-ok/50 bg-card/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-verdict-ok">
              OK
            </span>
          </div>
          <div className="text-sm">
            <MessageResponse>{solution}</MessageResponse>
          </div>
        </div>
      )}

      {/* Sources would give the answer away, so show them only with the solution */}
      {solutionShown && fromArticles && sources.length > 0 && (
        <div className="px-4 pb-4">
          <SourceChips label="Sources" sources={sources} />
        </div>
      )}

      {shown < 4 && (
        <div className="flex justify-end border-t border-border bg-muted/30 px-4 py-3">
          <button
            type="button"
            onClick={() => setShown(shown + 1)}
            className={cn(
              "rounded-sm border px-3.5 py-1.5 font-mono text-xs font-medium shadow-[2px_2px_0_0_var(--border)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              shown === 3
                ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                : "border-foreground/35 bg-card text-foreground hover:border-foreground hover:bg-accent",
            )}
          >
            {shown === 3 ? "Show solution" : "Next hint"}
          </button>
        </div>
      )}
    </div>
  );
}
