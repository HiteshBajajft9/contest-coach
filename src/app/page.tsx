import {
  ArrowRightIcon,
  CheckIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { CodeforcesPreview } from "@/components/landing/codeforces-preview";
import { HintPreview } from "@/components/landing/hint-preview";
import { Annotation } from "@/components/notebook/annotation";
import {
  NotebookMotionProvider,
  PaperSettle,
} from "@/components/notebook/notebook-motion";
import {
  FlowArrow,
  HintLadderSketch,
  SegmentTreeSketch,
  TopicBarSketch,
} from "@/components/notebook/sketch-diagrams";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const RULED_INDEX_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, var(--paper-grid) 27px, var(--paper-grid) 28px)",
};

const FEATURES = [
  {
    index: "01 · Hints",
    marginNote: "reveal one at a time",
    marginTone: "text-ink-soft",
    tiltClass: "md:-rotate-[0.8deg]",
    tapeClass: "-rotate-1",
    sketch: HintLadderSketch,
    title: "Step-by-step hints",
    description:
      "Paste a problem and uncover Hint 1, Hint 2, Hint 3, and finally the full solution one click at a time—so you keep the chance to solve it yourself.",
    detail: (
      <div className="flex flex-wrap items-center gap-1 font-mono text-[11px] tabular-nums">
        <span className="rounded-sm border border-primary bg-primary px-1.5 py-0.5 font-medium text-primary-foreground">
          Hint 1
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 shrink-0 text-muted-foreground"
        />
        <span className="rounded-sm border border-border bg-sticky-note-locked px-1.5 py-0.5 text-muted-foreground">
          Hint 2
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 shrink-0 text-muted-foreground"
        />
        <span className="rounded-sm border border-border bg-sticky-note-locked px-1.5 py-0.5 text-muted-foreground">
          Hint 3
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 shrink-0 text-muted-foreground"
        />
        <span className="rounded-sm border border-verdict-ok/50 bg-verdict-ok-bg px-1.5 py-0.5 font-medium text-verdict-ok">
          Solution
        </span>
      </div>
    ),
  },
  {
    index: "02 · Topics",
    marginNote: "from cp-algorithms",
    marginTone: "text-ink-soft",
    tiltClass: "md:rotate-[0.5deg]",
    tapeClass: "rotate-1",
    sketch: SegmentTreeSketch,
    title: "Grounded topic explanations",
    description:
      "Ask how an algorithm or data structure works. Answers are grounded in cp-algorithms.com articles, with links to the exact sections used.",
    detail: (
      <div className="flex flex-wrap gap-1.5">
        <span className="inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground/90">
          <span className="truncate">
            Segment Tree{" "}
            <span aria-hidden="true" className="text-muted-foreground">
              ›
            </span>{" "}
            Lazy Propagation
          </span>
        </span>
        <span className="inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground/90">
          <span className="truncate">
            Dijkstra{" "}
            <span aria-hidden="true" className="text-muted-foreground">
              ›
            </span>{" "}
            Sparse Graphs
          </span>
        </span>
      </div>
    ),
  },
  {
    index: "03 · Analysis",
    marginNote: "work on dp",
    marginTone: "text-red-pen-ink",
    tiltClass: "md:-rotate-[0.5deg]",
    tapeClass: "-rotate-1",
    sketch: TopicBarSketch,
    title: "Codeforces analysis",
    description:
      "Share your Codeforces handle. The coach reads recent submissions, ranks your weakest topics by wrong tries per problem, lists unsolved problems, and suggests what to practise.",
    detail: (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-verdict-wa/40 bg-verdict-wa-bg px-2.5 py-1.5 text-xs">
        <span className="flex items-center gap-1.5 font-mono font-medium text-foreground">
          dp
          <span className="rounded-sm border border-verdict-wa/40 bg-card/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-verdict-wa">
            Weakest
          </span>
        </span>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-verdict-wa">
          3.4 wrong / problem
        </span>
      </div>
    ),
  },
];

const STEPS = [
  {
    number: "1",
    plainLabel: "Step 01",
    icon: SparklesIcon,
    title: "Paste a problem, topic, or handle",
    description:
      "Start a chat with a problem statement you are stuck on, an algorithm name to learn, or your Codeforces handle.",
    boxClass:
      "rounded-[3px_8px_4px_10px] border border-foreground/45 bg-card md:-rotate-[0.9deg]",
    accentClass: "border-b border-dashed border-border pb-2.5",
    hasTape: true,
    noteTag: "input",
  },
  {
    number: "2",
    plainLabel: "Step 02",
    icon: SearchIcon,
    title: "Coach checks articles or submissions",
    description:
      "It searches cp-algorithms.com for matching sections, or reads your recent Codeforces submissions via the public API.",
    boxClass:
      "rounded-[12px_4px_10px_5px] border-2 border-dashed border-foreground/40 bg-sticky-note/70 md:rotate-[0.7deg] dark:bg-card",
    accentClass: "border-b border-border/80 pb-2.5",
    hasTape: false,
    noteTag: "lookup",
  },
  {
    number: "3",
    plainLabel: "Step 03",
    icon: CheckIcon,
    title: "Learn at your own pace",
    description:
      "Reveal hints one step at a time, jump straight to the exact source sections, or retry unsolved problems from your weakest topics.",
    boxClass:
      "rounded-[6px_12px_3px_8px] border border-verdict-ok/55 bg-card shadow-[3px_3px_0_0_var(--verdict-ok-bg)] md:-rotate-[0.6deg]",
    accentClass: "border-b border-verdict-ok/35 pb-2.5",
    hasTape: false,
    noteTag: "verdict: ok",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-background text-foreground">
      <main className="flex-1">
        {/* Hero */}
        <section className="notebook-grid relative border-b border-border">
          <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-22">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <p className="paper-shadow inline-flex max-w-full items-center gap-2 rounded-sm border border-foreground/25 bg-card px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-red-pen"
                />
                <span className="truncate">
                  AI coach · cp-algorithms grounded
                </span>
              </p>

              <div className="space-y-4">
                <h1 className="font-heading text-[2.75rem] leading-[1.04] font-normal tracking-[-0.015em] text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02]">
                  Get{" "}
                  <Annotation
                    type="circle"
                    colorVar="--red-pen"
                    padding={[2, 8, 2, 8]}
                    strokeWidth={2}
                  >
                    unstuck
                  </Annotation>{" "}
                  <Annotation
                    type="underline"
                    colorVar="--highlighter"
                    padding={[0, 2, 2, 2]}
                    strokeWidth={3}
                    className="whitespace-nowrap"
                  >
                    without spoiling
                  </Annotation>{" "}
                  the problem.
                </h1>
                <p className="max-w-lg text-[0.9375rem] leading-[1.6] text-muted-foreground sm:text-base sm:leading-[1.65]">
                  Contest Coach gives progressive hints one step at a time,
                  explains algorithms grounded in{" "}
                  <span className="font-medium text-foreground underline decoration-border underline-offset-4">
                    cp-algorithms.com
                  </span>
                  , and reads your Codeforces submissions to show what to
                  practise next.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/chat"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-10 gap-2 rounded-sm border border-primary bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[3px_3px_0_0_var(--border)] transition-transform hover:-translate-y-px hover:bg-primary/90 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  )}
                >
                  Start practising
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-10 rounded-sm border-foreground/35 bg-card px-5 text-sm font-medium text-foreground shadow-[2px_2px_0_0_var(--border)] hover:border-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:border-foreground/35 dark:bg-card dark:hover:bg-accent",
                  )}
                >
                  See how it works
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <HintPreview />
            </div>
          </div>
        </section>

        {/* Three features */}
        <section
          id="features"
          className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-heading text-[2rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[2.75rem] sm:leading-[1.06]">
              Three ways to{" "}
              <Annotation
                type="highlight"
                padding={[1, 4, 1, 4]}
                className="whitespace-nowrap"
              >
                practise smarter
              </Annotation>
            </h2>
            <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground sm:text-base sm:leading-[1.65]">
              Built around the things competitive programmers actually need
              between contests—no filler, no spoilers upfront.
            </p>
          </div>

          <NotebookMotionProvider>
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
              {FEATURES.map(
                (
                  {
                    index: cardIndex,
                    marginNote,
                    marginTone,
                    tiltClass,
                    tapeClass,
                    sketch: Sketch,
                    title,
                    description,
                    detail,
                  },
                  i,
                ) => (
                  <PaperSettle
                    key={title}
                    delay={i * 0.08}
                    className="h-full min-w-0"
                  >
                    <article
                      className={cn(
                        "paper-shadow relative flex h-full min-w-0 flex-col overflow-visible rounded-sm border border-border bg-card text-card-foreground transition-transform duration-200",
                        tiltClass,
                      )}
                    >
                      {/* Decorative masking tape strip */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute -top-2.5 left-1/2 h-3.5 w-16 -translate-x-1/2 rounded-[1px] border border-foreground/15 bg-highlighter/55 dark:border-highlighter/40 dark:bg-highlighter/25",
                          tapeClass,
                        )}
                      />

                      {/* Index card header above red ruled line */}
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border-b border-red-pen/70 px-4 pt-5 pb-2">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                          {cardIndex}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "font-hand text-[1.15rem] leading-none font-medium",
                            marginTone,
                          )}
                        >
                          {marginNote}
                        </span>
                      </div>

                      {/* Ruled index card body */}
                      <div
                        style={RULED_INDEX_STYLE}
                        className="flex flex-1 flex-col justify-between gap-5 px-4 pt-4 pb-5"
                      >
                        <div className="space-y-4">
                          <div className="flex justify-center rounded-sm border border-dashed border-border/80 bg-background/60 px-2 py-2.5">
                            <Sketch />
                          </div>

                          <div className="space-y-1.5">
                            <h3 className="font-sans text-[1.0625rem] leading-[1.3] font-semibold tracking-[-0.01em] text-foreground">
                              {title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {description}
                            </p>
                          </div>
                        </div>

                        <div>{detail}</div>
                      </div>
                    </article>
                  </PaperSettle>
                ),
              )}
            </div>
          </NotebookMotionProvider>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="border-y border-border bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="font-heading text-[2rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[2.75rem] sm:leading-[1.06]">
                How it works
              </h2>
              <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground sm:text-base sm:leading-[1.65]">
                One chat interface.{" "}
                <Annotation
                  type="highlight"
                  padding={[1, 4, 1, 4]}
                  className="whitespace-nowrap font-medium text-foreground"
                >
                  Three focused workflows.
                </Annotation>
              </p>
            </div>

            <NotebookMotionProvider>
              <ol className="mt-10 grid grid-cols-1 items-stretch md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
                {STEPS.map(
                  (
                    {
                      number,
                      plainLabel,
                      icon: Icon,
                      title,
                      description,
                      boxClass,
                      accentClass,
                      hasTape,
                      noteTag,
                    },
                    idx,
                  ) => (
                    <Fragment key={plainLabel}>
                      <li className="min-w-0">
                        <PaperSettle
                          delay={idx * 0.08}
                          className="h-full min-w-0"
                        >
                          <div
                            className={cn(
                              "paper-shadow relative flex h-full min-w-0 flex-col gap-3.5 overflow-visible p-5 transition-transform duration-200",
                              boxClass,
                            )}
                          >
                            {hasTape && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-2.5 left-6 h-3.5 w-14 -rotate-2 rounded-[1px] border border-foreground/15 bg-highlighter/55 dark:border-highlighter/40 dark:bg-highlighter/25"
                              />
                            )}

                            <div
                              className={cn(
                                "flex items-center justify-between gap-2",
                                accentClass,
                              )}
                            >
                              <div className="flex items-baseline gap-2">
                                <span
                                  aria-hidden="true"
                                  className="font-hand text-[1.75rem] leading-none font-semibold text-foreground"
                                >
                                  {number}.
                                </span>
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                                  {plainLabel}
                                </span>
                              </div>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-soft">
                                <span>{noteTag}</span>
                                <Icon
                                  aria-hidden="true"
                                  className="size-3.5 shrink-0"
                                />
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <h3 className="font-sans text-[1.0625rem] leading-[1.3] font-semibold tracking-[-0.01em] text-foreground">
                                {title}
                              </h3>
                              <p className="text-sm leading-relaxed text-muted-foreground">
                                {description}
                              </p>
                            </div>
                          </div>
                        </PaperSettle>
                      </li>

                      {idx < STEPS.length - 1 && (
                        <li
                          aria-hidden="true"
                          className="flex shrink-0 items-center justify-center py-1.5 md:px-2 md:py-0"
                        >
                          <FlowArrow
                            direction="down"
                            className="h-9 w-8 text-ink-soft md:hidden"
                          />
                          <FlowArrow
                            direction="right"
                            className="hidden h-7 w-11 text-ink-soft md:block lg:w-14"
                          />
                        </li>
                      )}
                    </Fragment>
                  ),
                )}
              </ol>
            </NotebookMotionProvider>
          </div>
        </section>

        {/* Codeforces analysis mock */}
        <section
          id="codeforces-analysis"
          className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <p className="paper-shadow inline-flex max-w-full items-center gap-2 rounded-sm border border-foreground/25 bg-card px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-soft">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-cf-expert"
                />
                Codeforces analysis
              </p>
              <h2 className="font-heading text-[2rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[2.75rem] sm:leading-[1.06]">
                Find the topics costing you{" "}
                <Annotation
                  type="highlight"
                  padding={[1, 4, 1, 4]}
                  className="whitespace-nowrap"
                >
                  submissions
                </Annotation>
              </h2>
              <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground sm:text-base sm:leading-[1.65]">
                Enter your handle and Contest Coach pulls your recent
                submissions from the public Codeforces API, groups them by tag,
                and surfaces where wrong tries pile up.
              </p>
              <ul className="space-y-2.5 pt-1 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-verdict-ok"
                  />
                  <span>
                    Ranks weakest topics by wrong submissions per attempted
                    problem (skipping compilation errors).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-verdict-ok"
                  />
                  <span>
                    Filters out topics with fewer than 3 attempted problems so
                    one rough task does not skew the list.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-verdict-ok"
                  />
                  <span>
                    Lists recent unsolved problems with ratings and last
                    verdicts, paired with matching articles to read.
                  </span>
                </li>
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <CodeforcesPreview />
            </div>
          </div>
        </section>

        {/* Final CTA ticket card */}
        <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 sm:pb-20">
          <NotebookMotionProvider>
            <PaperSettle>
              <div className="paper-shadow relative overflow-visible rounded-sm border border-foreground/30 bg-card text-card-foreground">
                {/* Top ticket stamp bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-foreground/25 bg-muted/45 px-5 py-2.5 font-mono text-[11px] text-ink-soft sm:px-8">
                  <span className="font-semibold uppercase tracking-[0.08em]">
                    Submission Ticket · #01
                  </span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
                    <span>
                      problem:{" "}
                      <span className="font-medium text-foreground">
                        your next one
                      </span>
                    </span>
                    <span>
                      verdict:{" "}
                      <span className="rounded-sm border border-foreground/25 bg-sticky-note px-1.5 py-px font-medium text-foreground">
                        pending
                      </span>
                    </span>
                  </div>
                </div>

                {/* Perforated body + stub */}
                <div className="relative flex flex-col items-start justify-between gap-6 px-5 py-7 sm:px-8 sm:py-9 md:flex-row md:items-center md:gap-0">
                  <div className="max-w-xl space-y-2 md:pr-8">
                    <h2 className="font-heading text-[2rem] leading-[1.08] font-normal tracking-[-0.01em] text-foreground sm:text-[2.5rem]">
                      Ready for your next problem?
                    </h2>
                    <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground sm:text-base">
                      Open the coach to paste a problem for hints, look up an
                      algorithm section, or check your Codeforces handle.
                    </p>
                  </div>

                  {/* Tear seam (horizontal on mobile, vertical on md+) */}
                  <div
                    aria-hidden="true"
                    className="relative w-full border-t border-dashed border-foreground/30 md:hidden"
                  />

                  <div className="relative flex shrink-0 flex-col items-start gap-2.5 md:items-end md:border-l md:border-dashed md:border-foreground/30 md:py-2 md:pl-8">
                    {/* Decorative ticket notches along the vertical tear line */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-11 -left-[9px] hidden size-4 rounded-full border border-foreground/25 bg-background md:block"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-11 -left-[9px] hidden size-4 rounded-full border border-foreground/25 bg-background md:block"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      judge queue · ready
                    </span>
                    <Link
                      href="/chat"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-11 shrink-0 gap-2 rounded-sm border border-primary bg-primary px-5 font-mono text-sm font-medium text-primary-foreground shadow-[3px_3px_0_0_var(--border)] transition-transform hover:-translate-y-px hover:bg-primary/90 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      )}
                    >
                      Submit
                      <ArrowRightIcon aria-hidden="true" className="size-4" />
                      <span>Start practising</span>
                    </Link>
                  </div>
                </div>
              </div>
            </PaperSettle>
          </NotebookMotionProvider>
        </section>
      </main>

      <footer className="border-t border-border bg-background/80">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-2 px-4 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>
            Contest Coach — explanations and hints grounded in{" "}
            <a
              href="https://cp-algorithms.com/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              cp-algorithms.com
            </a>
            .
          </p>
          <p>
            <Link
              href="/chat"
              className="transition-colors hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Open Contest Coach chat
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
