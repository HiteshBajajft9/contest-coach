"use client";

import { useState } from "react";
import { CircleCheckIcon, ExternalLinkIcon, LightbulbIcon, TriangleAlertIcon} from "lucide-react";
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
      <span className="text-xs text-muted-foreground">{label}:</span>
      {unique.map((source) => (
        <a
          key={source.url + source.heading}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          title={`${source.title} > ${source.heading}`}
          className="inline-flex max-w-full items-center gap-1 rounded-full border bg-muted/50 px-2.5 py-0.5 text-xs text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="truncate">
            {source.title} <span className="text-muted-foreground">›</span>{" "}
            {source.heading}
          </span>
          <ExternalLinkIcon className="size-3 shrink-0 opacity-60" />
        </a>
      ))}
    </div>
  );
}

// Shows Hint 1 first. Each click reveals one more level.
export function HintCard({ fromArticles, hint1, hint2, hint3, solution, sources }: Props) {
  // How many levels are visible: 1 = only Hint 1, 4 = everything
  const [shown, setShown] = useState(1);

  const hints = [
    { label: "Hint 1", text: hint1 },
    { label: "Hint 2", text: hint2 },
    { label: "Hint 3", text: hint3 },
  ];
  const solutionShown = shown === 4;

  return (
    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
      <div className="flex items-center justify-between gap-2 border-b bg-muted/40 px-4 py-2.5">
        <span className="flex items-center gap-2 text-sm font-medium">
          <LightbulbIcon className="size-4 text-amber-500" />
          Step-by-step hints
        </span>
        <span className="text-xs text-muted-foreground">
          {Math.min(shown, 3)} of 3 hints{solutionShown ? " · solution" : ""}
        </span>
      </div>
      {!fromArticles && (
        <div className="mx-4 mt-4 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-300">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
          <p>No article in my library covers this. These hints are from general knowledge, so double-check them.</p>
        </div>
      )}
      <ol className="px-4 pt-4">
        {hints.map(({ label, text }, i) => {
          const visible = i < shown;
          const isLast = i === hints.length - 1;
          return (
            <li key={label} className="relative flex gap-3 pb-4">
              {/* The line joining this step to the next */}
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute top-7 bottom-0 left-3 w-px -translate-x-1/2 bg-border"
                />
              )}
              <span
                className={cn(
                  "relative z-[1] flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  visible
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground",
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p
                  className={cn(
                    "text-sm font-medium",
                    !visible && "text-muted-foreground",
                  )}
                >
                  {label}
                </p>
                {visible ? (
                  <div className="mt-1 text-sm">
                    <MessageResponse>{text}</MessageResponse>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Hidden: try on your own first
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {solutionShown && (
        <div className="mx-4 mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CircleCheckIcon className="size-4" />
            Solution
          </p>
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
        <div className="flex justify-end border-t px-4 py-3">
          <button
            type="button"
            onClick={() => setShown(shown + 1)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              shown === 3
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "border hover:bg-muted",
            )}
          >
            {shown === 3 ? "Show solution" : "Next hint"}
          </button>
        </div>
      )}
    </div>
  );
}
