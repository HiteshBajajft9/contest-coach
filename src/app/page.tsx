import {
  ArrowRightIcon,
  BookOpenIcon,
  ChartColumnIcon,
  CheckIcon,
  ExternalLinkIcon,
  LightbulbIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import { CodeforcesPreview } from "@/components/landing/codeforces-preview";
import { HintPreview } from "@/components/landing/hint-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: LightbulbIcon,
    accent: "text-amber-600 dark:text-amber-400",
    accentBg: "bg-amber-500/10 border-amber-500/20",
    title: "Step-by-step hints",
    description:
      "Paste a problem and uncover Hint 1, Hint 2, Hint 3, and finally the full solution one click at a time—so you keep the chance to solve it yourself.",
    detail: (
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
        <span className="rounded-md border border-primary bg-primary px-2 py-0.5 font-medium text-primary-foreground">
          Hint 1
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 text-muted-foreground"
        />
        <span className="rounded-md border bg-muted/50 px-2 py-0.5 text-muted-foreground">
          Hint 2
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 text-muted-foreground"
        />
        <span className="rounded-md border bg-muted/50 px-2 py-0.5 text-muted-foreground">
          Hint 3
        </span>
        <ArrowRightIcon
          aria-hidden="true"
          className="size-3 text-muted-foreground"
        />
        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-400">
          Solution
        </span>
      </div>
    ),
  },
  {
    icon: BookOpenIcon,
    accent: "text-emerald-600 dark:text-emerald-400",
    accentBg: "bg-emerald-500/10 border-emerald-500/20",
    title: "Grounded topic explanations",
    description:
      "Ask how an algorithm or data structure works. Answers are grounded in cp-algorithms.com articles, with links to the exact sections used.",
    detail: (
      <div className="flex flex-wrap gap-1.5">
        <span className="inline-flex max-w-full items-center gap-1 rounded-full border bg-muted/50 px-2.5 py-0.5 text-[11px] text-foreground/80">
          <span className="truncate">
            Segment Tree <span className="text-muted-foreground">›</span> Lazy
            Propagation
          </span>
          <ExternalLinkIcon
            aria-hidden="true"
            className="size-2.5 shrink-0 opacity-60"
          />
        </span>
        <span className="inline-flex max-w-full items-center gap-1 rounded-full border bg-muted/50 px-2.5 py-0.5 text-[11px] text-foreground/80">
          <span className="truncate">
            Dijkstra <span className="text-muted-foreground">›</span> Sparse
            Graphs
          </span>
          <ExternalLinkIcon
            aria-hidden="true"
            className="size-2.5 shrink-0 opacity-60"
          />
        </span>
      </div>
    ),
  },
  {
    icon: ChartColumnIcon,
    accent: "text-foreground",
    accentBg: "bg-muted border-border",
    title: "Codeforces analysis",
    description:
      "Share your Codeforces handle. The coach reads recent submissions, ranks your weakest topics by wrong tries per problem, lists unsolved problems, and suggests what to practise.",
    detail: (
      <div className="flex items-center justify-between gap-2 rounded-lg border bg-amber-500/10 px-2.5 py-1.5 text-xs">
        <span className="flex items-center gap-1.5 font-medium">
          dp
          <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
            Weakest
          </span>
        </span>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-amber-700 dark:text-amber-400">
          3.4 wrong / problem
        </span>
      </div>
    ),
  },
];

const STEPS = [
  {
    number: "01",
    icon: SparklesIcon,
    title: "Paste a problem, topic, or handle",
    description:
      "Start a chat with a problem statement you are stuck on, an algorithm name to learn, or your Codeforces handle.",
  },
  {
    number: "02",
    icon: SearchIcon,
    title: "Coach checks articles or submissions",
    description:
      "It searches cp-algorithms.com for matching sections, or reads your recent Codeforces submissions via the public API.",
  },
  {
    number: "03",
    icon: CheckIcon,
    title: "Learn at your own pace",
    description:
      "Reveal hints one step at a time, jump straight to the exact source sections, or retry unsolved problems from your weakest topics.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-background text-foreground">
      <main className="flex-1">
        {/* Hero */}
        <section className="relative border-b">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,var(--color-muted),transparent_70%)] opacity-80 dark:opacity-50"
          />
          <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <Badge variant="outline" className="gap-1.5 font-normal">
                <LightbulbIcon className="size-3 text-amber-500" />
                AI coach for competitive programmers
              </Badge>

              <div className="space-y-4">
                <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">
                  Get unstuck without spoiling the problem.
                </h1>
                <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Contest Coach gives progressive hints one step at a time,
                  explains algorithms grounded in{" "}
                  <span className="font-medium text-foreground">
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
                    "h-10 gap-2 px-5 text-sm font-medium",
                  )}
                >
                  Start practising
                  <ArrowRightIcon className="size-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-10 px-5 text-sm",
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
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Three ways to practise smarter
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Built around the things competitive programmers actually need
              between contests—no filler, no spoilers upfront.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {FEATURES.map(
              ({
                icon: Icon,
                accent,
                accentBg,
                title,
                description,
                detail,
              }) => (
                <Card
                  key={title}
                  className="flex h-full flex-col justify-between gap-5 border bg-card ring-1 ring-border"
                >
                  <CardHeader className="gap-3">
                    <div
                      className={cn(
                        "flex size-9 items-center justify-center rounded-lg border",
                        accentBg,
                      )}
                    >
                      <Icon className={cn("size-4", accent)} />
                    </div>
                    <div className="space-y-1.5">
                      <CardTitle className="text-base font-semibold">
                        <h3>{title}</h3>
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">{detail}</CardContent>
                </Card>
              ),
            )}
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="border-y bg-muted/30 py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                How it works
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                One chat interface. Three focused workflows.
              </p>
            </div>

            <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {STEPS.map(({ number, icon: Icon, title, description }) => (
                <li
                  key={number}
                  className="flex flex-col gap-3 rounded-xl border bg-card p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {number}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Codeforces analysis mock */}
        <section
          id="codeforces-analysis"
          className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <Badge variant="outline" className="font-normal">
                Codeforces analysis
              </Badge>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Find the topics costing you submissions
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Enter your handle and Contest Coach pulls your recent
                submissions from the public Codeforces API, groups them by tag,
                and surfaces where wrong tries pile up.
              </p>
              <ul className="space-y-2.5 pt-1 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    Ranks weakest topics by wrong submissions per attempted
                    problem (skipping compilation errors).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    Filters out topics with fewer than 3 attempted problems so
                    one rough task does not skew the list.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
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

        {/* Final CTA band */}
        <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-muted/40 p-6 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Ready for your next problem?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Open the coach to paste a problem for hints, look up an
                algorithm section, or check your Codeforces handle.
              </p>
            </div>
            <Link
              href="/chat"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 shrink-0 gap-2 px-5 text-sm font-medium",
              )}
            >
              Start practising
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>
            Contest Coach — explanations and hints grounded in{" "}
            <a
              href="https://cp-algorithms.com/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              cp-algorithms.com
            </a>
            .
          </p>
          <p>
            <Link
              href="/chat"
              className="transition-colors hover:text-foreground hover:underline hover:underline-offset-4"
            >
              Open Contest Coach chat
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
