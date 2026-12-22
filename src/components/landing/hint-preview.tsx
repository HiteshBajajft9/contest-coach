"use client";

import {
  ChevronRightIcon,
  CircleCheckIcon,
  ExternalLinkIcon,
  LockIcon,
  RotateCcwIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { NotebookMotionProvider } from "@/components/notebook/notebook-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PREVIEW_HINTS = [
  {
    label: "Hint 1",
    tiltClass: "lg:-rotate-[0.8deg]",
    tapeClass: "left-1/2 -translate-x-1/2 -rotate-1",
    text: "Think about scanning the array from left to right. If you already know the smallest possible ending value for an increasing subsequence of each length, which value should you update for the next number?",
  },
  {
    label: "Hint 2",
    tiltClass: "lg:rotate-[0.6deg]",
    tapeClass: "left-1/2 -translate-x-1/2 rotate-1",
    text: "Keep a list of tail values (one per subsequence length) and use binary search to find where the current element fits. That drops the scan from quadratic to logarithmic per element.",
  },
  {
    label: "Hint 3",
    tiltClass: "lg:-rotate-[0.4deg]",
    tapeClass: "left-1/2 -translate-x-1/2 -rotate-1",
    text: "Watch strict vs. non-strict order: for a strictly increasing subsequence, replace the first tail that is greater than or equal to the current value (lower_bound), not strictly greater.",
  },
];

const SOLUTION_SOURCE = {
  title: "Longest increasing subsequence",
  heading: "Solution in O(n log n) with dynamic programming and binary search",
  url: "https://cp-algorithms.com/sequences/longest_increasing_subsequence.html",
};

const PAPER_FLIP_EASE = [0.22, 1, 0.36, 1] as const;

export function HintPreview() {
  const [shown, setShown] = useState(1);
  const [announcement, setAnnouncement] = useState("");
  const prefersReduced = useReducedMotion();
  const solutionShown = shown === 4;

  const handleAction = () => {
    if (shown < 3) {
      const next = shown + 1;
      setShown(next);
      setAnnouncement(`Hint ${next} of 3 revealed`);
    } else if (shown === 3) {
      setShown(4);
      setAnnouncement("Solution revealed");
    } else {
      setShown(1);
      setAnnouncement("Preview reset to Hint 1");
    }
  };

  return (
    <NotebookMotionProvider>
      <div className="w-full min-w-0 space-y-5">
        {/* Codeforces-style problem statement card */}
        <article className="paper-shadow relative overflow-visible rounded-sm border border-border bg-card px-4 pt-5 pb-4 text-card-foreground sm:px-5 lg:-rotate-[0.6deg]">
          {/* Masking tape strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-1 rounded-[1px] border border-foreground/15 bg-highlighter/55 dark:border-highlighter/40 dark:bg-highlighter/25"
          />

          <div className="space-y-1.5 border-b border-dashed border-border pb-3">
            <h2 className="font-sans text-base font-semibold tracking-tight text-foreground sm:text-[1.0625rem]">
              A. Longest Increasing Subsequence
            </h2>
            <dl className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums text-muted-foreground">
              <div className="flex items-center gap-1">
                <dt>time limit:</dt>
                <dd className="text-foreground">2 s</dd>
              </div>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <div className="flex items-center gap-1">
                <dt>memory limit:</dt>
                <dd className="text-foreground">256 MB</dd>
              </div>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <div className="flex items-center gap-1">
                <dt className="sr-only">constraint</dt>
                <dd className="rounded-sm border border-border bg-muted/60 px-1.5 py-px font-medium text-foreground">
                  n ≤ 2·10⁵
                </dd>
              </div>
            </dl>
          </div>

          <p className="pt-3 text-sm leading-relaxed text-card-foreground/95">
            Find the length of the longest strictly increasing subsequence in an
            array of integers.
          </p>
        </article>

        {/* Three hints as sticky notes */}
        <ol className="space-y-3.5 [perspective:900px]">
          {PREVIEW_HINTS.map(({ label, tiltClass, tapeClass, text }, index) => {
            const visible = index < shown;
            return (
              <li
                key={label}
                className={cn(
                  "relative min-w-0 transition-transform duration-200",
                  tiltClass,
                )}
              >
                {visible ? (
                  <motion.div
                    key={`${label}-open`}
                    initial={
                      prefersReduced || index === 0
                        ? false
                        : { opacity: 0, rotateX: -14, y: -6 }
                    }
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.32, ease: PAPER_FLIP_EASE }
                    }
                    style={{ transformOrigin: "top center" }}
                    className="paper-shadow relative overflow-visible rounded-sm border border-border bg-sticky-note px-4 pt-4 pb-3.5 text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-2 h-3.5 w-14 rounded-[1px] border border-foreground/15 bg-highlighter/55 dark:border-highlighter/40 dark:bg-highlighter/25",
                        tapeClass,
                      )}
                    />
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="leading-none">
                        <span
                          aria-hidden="true"
                          className="font-hand text-[1.35rem] leading-none font-semibold text-foreground"
                        >
                          {label}
                        </span>
                        <span className="sr-only">{label} — revealed</span>
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-soft">
                        Step {index + 1}/3
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/95 sm:text-sm">
                      {text}
                    </p>
                  </motion.div>
                ) : (
                  <div className="relative overflow-visible rounded-sm border border-dashed border-border bg-sticky-note-locked px-4 py-3 text-foreground">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-2 h-3.5 w-14 rounded-[1px] border border-foreground/15 bg-muted/90 dark:border-border dark:bg-accent/90",
                        tapeClass,
                      )}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h3 className="flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground">
                        <LockIcon
                          aria-hidden="true"
                          className="size-3 shrink-0"
                        />
                        <span>{label} — locked</span>
                      </h3>
                      <span className="font-hand text-[1.15rem] leading-none font-medium text-ink-soft">
                        try it yourself first
                      </span>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Solution revealed only at step 4 */}
        {solutionShown && (
          <div className="[perspective:900px]">
            <motion.div
              key="solution-open"
              initial={
                prefersReduced ? false : { opacity: 0, rotateX: -14, y: -6 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.32, ease: PAPER_FLIP_EASE }
              }
              style={{ transformOrigin: "top center" }}
              className="paper-shadow relative space-y-3 rounded-sm border border-verdict-ok/40 bg-verdict-ok-bg p-4 text-foreground lg:rotate-[0.3deg]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-verdict-ok">
                  <CircleCheckIcon
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                  Solution
                </h3>
                <span className="inline-flex items-center rounded-sm border border-verdict-ok/60 bg-card/85 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums tracking-wide text-verdict-ok">
                  OK · O(n log n)
                </span>
              </div>
              <p className="text-xs leading-relaxed text-foreground/95 sm:text-sm">
                Maintain{" "}
                <code className="rounded-sm border border-verdict-ok/25 bg-card/70 px-1 font-mono text-xs text-foreground">
                  d
                </code>{" "}
                where{" "}
                <code className="rounded-sm border border-verdict-ok/25 bg-card/70 px-1 font-mono text-xs text-foreground">
                  d[l]
                </code>{" "}
                is the smallest tail of an increasing subsequence of length{" "}
                <code className="rounded-sm border border-verdict-ok/25 bg-card/70 px-1 font-mono text-xs text-foreground">
                  l
                </code>
                . For each{" "}
                <code className="rounded-sm border border-verdict-ok/25 bg-card/70 px-1 font-mono text-xs text-foreground">
                  x
                </code>
                , update the first element{" "}
                <code className="rounded-sm border border-verdict-ok/25 bg-card/70 px-1 font-mono text-xs text-foreground">
                  ≥ x
                </code>{" "}
                via binary search. Runs in{" "}
                <span className="font-mono font-medium">O(n log n)</span> time
                and <span className="font-mono font-medium">O(n)</span> memory.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="font-mono text-[11px] text-ink-soft">
                  Source:
                </span>
                <a
                  href={SOLUTION_SOURCE.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex max-w-full items-center gap-1 rounded-sm border border-verdict-ok/35 bg-card px-2 py-0.5 text-xs text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="truncate">
                    {SOLUTION_SOURCE.title}{" "}
                    <span aria-hidden="true" className="text-muted-foreground">
                      ›
                    </span>{" "}
                    {SOLUTION_SOURCE.heading}
                  </span>
                  <ExternalLinkIcon
                    aria-hidden="true"
                    className="size-3 shrink-0 opacity-70"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        )}

        {/* Controls & polite live region */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {solutionShown
              ? "Sources unlock with the solution."
              : `${Math.min(shown, 3)} of 3 hints revealed`}
          </span>
          <Button
            type="button"
            size="sm"
            variant={shown === 3 ? "default" : "outline"}
            onClick={handleAction}
            className={cn(
              "h-9 rounded-sm px-3.5 font-mono text-xs font-medium shadow-[2px_2px_0_0_var(--border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              shown === 3
                ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                : "border-foreground/35 bg-card text-foreground hover:border-foreground hover:bg-accent dark:border-foreground/35 dark:bg-card dark:hover:bg-accent",
            )}
          >
            {shown < 3 ? (
              <>
                Next hint
                <ChevronRightIcon aria-hidden="true" className="size-3.5" />
              </>
            ) : shown === 3 ? (
              <>
                Show solution
                <ChevronRightIcon aria-hidden="true" className="size-3.5" />
              </>
            ) : (
              <>
                <RotateCcwIcon aria-hidden="true" className="size-3.5" />
                Reset preview
              </>
            )}
          </Button>
        </div>

        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {announcement}
        </p>
      </div>
    </NotebookMotionProvider>
  );
}
