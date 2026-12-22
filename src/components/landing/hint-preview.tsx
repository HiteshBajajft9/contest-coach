"use client";

import {
  ChevronRightIcon,
  CircleCheckIcon,
  ExternalLinkIcon,
  LightbulbIcon,
  RotateCcwIcon,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PREVIEW_HINTS = [
  {
    label: "Hint 1",
    text: "Think about scanning the array from left to right. If you already know the smallest possible ending value for an increasing subsequence of each length, which value should you update for the next number?",
  },
  {
    label: "Hint 2",
    text: "Keep a list of tail values (one per subsequence length) and use binary search to find where the current element fits. That drops the scan from quadratic to logarithmic per element.",
  },
  {
    label: "Hint 3",
    text: "Watch strict vs. non-strict order: for a strictly increasing subsequence, replace the first tail that is greater than or equal to the current value (lower_bound), not strictly greater.",
  },
];

const SOLUTION_SOURCE = {
  title: "Longest increasing subsequence",
  heading: "Solution in O(n log n) with dynamic programming and binary search",
  url: "https://cp-algorithms.com/sequences/longest_increasing_subsequence.html",
};

export function HintPreview() {
  const [shown, setShown] = useState(1);
  const solutionShown = shown === 4;

  return (
    <div className="w-full min-w-0">
      <Card
        size="sm"
        className="gap-0 border bg-card py-0 shadow-sm ring-1 ring-border"
      >
        {/* Prompt snippet header */}
        <div className="border-b bg-muted/30 px-4 py-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Example prompt
            </span>
            <Badge variant="outline" className="font-mono text-[10px]">
              n ≤ 2·10⁵
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
            Find the length of the longest strictly increasing subsequence in an
            array of integers.
          </p>
        </div>

        {/* Hint card header matching the real HintCard */}
        <div className="flex items-center justify-between gap-2 border-b bg-muted/50 px-4 py-2.5">
          <span className="flex items-center gap-2 text-sm font-medium">
            <LightbulbIcon className="size-4 shrink-0 text-amber-500" />
            Step-by-step hints
          </span>
          <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
            {Math.min(shown, 3)} of 3 hints{solutionShown ? " · solution" : ""}
          </span>
        </div>

        {/* Numbered steps 1-3 */}
        <ol className="px-4 pt-4">
          {PREVIEW_HINTS.map(({ label, text }, index) => {
            const visible = index < shown;
            const isLast = index === PREVIEW_HINTS.length - 1;
            return (
              <li key={label} className="relative flex gap-3 pb-4">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-7 bottom-0 left-3 w-px -translate-x-1/2 bg-border"
                  />
                )}
                <span
                  className={cn(
                    "relative z-[1] flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors",
                    visible
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  {index + 1}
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
                    <p className="mt-1 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                      {text}
                    </p>
                  ) : (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Hidden: try on your own first
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Solution revealed only at step 4 */}
        {solutionShown && (
          <div className="mx-4 mb-4 space-y-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5">
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <CircleCheckIcon className="size-4 shrink-0" />
              Solution
            </p>
            <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
              Maintain{" "}
              <code className="rounded bg-muted px-1 font-mono text-xs">d</code>{" "}
              where{" "}
              <code className="rounded bg-muted px-1 font-mono text-xs">
                d[l]
              </code>{" "}
              is the smallest tail of an increasing subsequence of length{" "}
              <code className="rounded bg-muted px-1 font-mono text-xs">l</code>
              . For each{" "}
              <code className="rounded bg-muted px-1 font-mono text-xs">x</code>
              , update the first element{" "}
              <code className="rounded bg-muted px-1 font-mono text-xs">
                ≥ x
              </code>{" "}
              via binary search. Runs in{" "}
              <span className="font-mono font-medium">O(n log n)</span> time and{" "}
              <span className="font-mono font-medium">O(n)</span> memory.
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-xs text-muted-foreground">Source:</span>
              <a
                href={SOLUTION_SOURCE.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex max-w-full items-center gap-1 rounded-full border bg-background px-2.5 py-0.5 text-xs text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                <span className="truncate">
                  {SOLUTION_SOURCE.title}{" "}
                  <span className="text-muted-foreground">›</span>{" "}
                  {SOLUTION_SOURCE.heading}
                </span>
                <ExternalLinkIcon className="size-3 shrink-0 opacity-60" />
              </a>
            </div>
          </div>
        )}

        {/* Footer controls */}
        <div className="flex items-center justify-between gap-2 border-t bg-muted/20 px-4 py-3">
          <span className="text-[11px] text-muted-foreground">
            {solutionShown
              ? "Sources unlock with the solution."
              : "Click to try the reveal flow."}
          </span>
          {shown < 4 ? (
            <Button
              type="button"
              size="sm"
              variant={shown === 3 ? "default" : "outline"}
              onClick={() => setShown((prev) => Math.min(prev + 1, 4))}
            >
              {shown === 3 ? "Show solution" : "Next hint"}
              <ChevronRightIcon className="size-3.5" />
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setShown(1)}
            >
              <RotateCcwIcon className="size-3.5" />
              Reset preview
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
