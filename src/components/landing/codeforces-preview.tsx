import { ChartColumnIcon, ExternalLinkIcon } from "lucide-react";
import {
  getRankColorClass,
  getVerdictStyle,
} from "@/components/notebook/codeforces-style";
import {
  HandDrawnProgressBar,
  RedPenCircle,
} from "@/components/notebook/sketch-diagrams";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type TopicRow = {
  tag: string;
  solved: number;
  attempted: number;
  wrongPerProblem: string;
  typicalRating: number;
  lastVerdict: string;
  weakest?: boolean;
};

const SAMPLE_TOPICS: TopicRow[] = [
  {
    tag: "dp",
    solved: 5,
    attempted: 11,
    wrongPerProblem: "3.4",
    typicalRating: 1700,
    lastVerdict: "WRONG_ANSWER",
    weakest: true,
  },
  {
    tag: "graphs",
    solved: 4,
    attempted: 7,
    wrongPerProblem: "2.1",
    typicalRating: 1900,
    lastVerdict: "TIME_LIMIT_EXCEEDED",
  },
  {
    tag: "binary search",
    solved: 8,
    attempted: 10,
    wrongPerProblem: "1.3",
    typicalRating: 1400,
    lastVerdict: "OK",
  },
  {
    tag: "greedy",
    solved: 12,
    attempted: 13,
    wrongPerProblem: "0.7",
    typicalRating: 1200,
    lastVerdict: "OK",
  },
];

const SAMPLE_UNSOLVED = [
  {
    name: "Example: Weighted Tree Paths",
    rating: 2100,
    verdict: "WRONG_ANSWER",
  },
  {
    name: "Example: Prefix Partition Count",
    rating: 1500,
    verdict: "TIME_LIMIT_EXCEEDED",
  },
  {
    name: "Example: Grid Parity Check",
    rating: 1100,
    verdict: "OK",
  },
];

const SAMPLE_SOLVE_RATE = 71;

export function CodeforcesPreview() {
  return (
    <div className="paper-shadow relative overflow-visible rounded-sm border border-border bg-card text-card-foreground lg:rotate-[0.4deg]">
      {/* Masking tape strip */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 right-8 h-3.5 w-16 rotate-1 rounded-[1px] border border-foreground/15 bg-highlighter/55 dark:border-highlighter/40 dark:bg-highlighter/25"
      />

      {/* Standings header */}
      <div className="space-y-3 border-b border-border bg-muted/45 px-4 pt-4 pb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Contest Standings · Topic Breakdown
            </p>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <ChartColumnIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-ink-soft"
              />
              <span className="truncate font-mono">sample_handle</span>
              <span
                className={cn(
                  "font-mono text-xs font-semibold tabular-nums",
                  getRankColorClass(1680),
                )}
                title="Example rating (Expert)"
              >
                1680
              </span>
            </p>
          </div>
          <span className="rounded-sm border border-dashed border-foreground/35 bg-card px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink-soft">
            Example data
          </span>
        </div>

        {/* Summary metrics + hand-drawn solve-rate bar */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 sm:col-span-5">
            <div className="rounded-sm border border-border bg-background px-2.5 py-2">
              <p className="font-mono text-base leading-tight font-semibold tabular-nums">
                142
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                Submissions
              </p>
            </div>
            <div className="rounded-sm border border-border bg-background px-2.5 py-2">
              <p className="font-mono text-base leading-tight font-semibold tabular-nums">
                29/41
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                Solved
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-1.5 rounded-sm border border-border bg-background px-3 py-2 sm:col-span-7">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                Solve rate
              </span>
              <span className="font-mono text-base leading-tight font-semibold tabular-nums text-verdict-ok">
                {SAMPLE_SOLVE_RATE}%
              </span>
            </div>
            <HandDrawnProgressBar value={SAMPLE_SOLVE_RATE} />
          </div>
        </div>
      </div>

      {/* Standings table (scrolls sideways inside the card on mobile) */}
      <Table className="font-mono text-xs tabular-nums">
        <TableHeader className="bg-muted/30">
          <TableRow className="border-b border-border hover:bg-transparent">
            <TableHead className="h-9 px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              #
            </TableHead>
            <TableHead className="h-9 px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Topic
            </TableHead>
            <TableHead className="h-9 px-3 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Solved
            </TableHead>
            <TableHead className="h-9 px-3 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Rating
            </TableHead>
            <TableHead className="h-9 px-3 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Wrong/Prob
            </TableHead>
            <TableHead className="h-9 px-3 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Last
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SAMPLE_TOPICS.map((topic, index) => {
            const verdict = getVerdictStyle(topic.lastVerdict);
            return (
              <TableRow
                key={topic.tag}
                className={cn(
                  "border-b border-border/80",
                  topic.weakest
                    ? "bg-verdict-wa-bg/45 hover:bg-verdict-wa-bg/65"
                    : "hover:bg-accent/45",
                )}
              >
                <TableCell className="px-3 py-3 text-muted-foreground">
                  {index + 1}
                </TableCell>
                <TableCell className="px-3 py-3">
                  <div className="flex items-center gap-2.5">
                    {topic.weakest ? (
                      <span className="relative inline-flex items-center font-sans text-xs font-semibold text-foreground">
                        <RedPenCircle className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] text-red-pen" />
                        <span className="relative">{topic.tag}</span>
                      </span>
                    ) : (
                      <span className="font-sans text-xs font-medium text-foreground">
                        {topic.tag}
                      </span>
                    )}
                    {topic.weakest && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="rounded-sm border border-verdict-wa/45 bg-verdict-wa-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-verdict-wa">
                          weakest
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-hand text-[1.1rem] leading-none font-medium text-red-pen-ink"
                        >
                          work on this →
                        </span>
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="px-3 py-3 text-right text-foreground">
                  {topic.solved}/{topic.attempted}
                </TableCell>
                <TableCell
                  className={cn(
                    "px-3 py-3 text-right font-semibold",
                    getRankColorClass(topic.typicalRating),
                  )}
                >
                  {topic.typicalRating}
                </TableCell>
                <TableCell
                  className={cn(
                    "px-3 py-3 text-right font-semibold",
                    topic.weakest ? "text-verdict-wa" : "text-foreground",
                  )}
                >
                  {topic.wrongPerProblem}
                </TableCell>
                <TableCell className="px-3 py-3 text-right">
                  <span
                    title={topic.lastVerdict}
                    className={cn(
                      "inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                      verdict.className,
                    )}
                  >
                    {verdict.label}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Example recent submissions / unsolved list showcasing rank & verdict palette */}
      <div className="space-y-2 border-t border-dashed border-border bg-background/40 px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Recent submissions (example)
          </p>
          <p className="font-mono text-[10px] tabular-nums text-muted-foreground">
            Rank colours: <span className={getRankColorClass(1000)}>1000</span>{" "}
            <span className={getRankColorClass(1200)}>1200</span>{" "}
            <span className={getRankColorClass(1500)}>1500</span>{" "}
            <span className={getRankColorClass(1700)}>1700</span>{" "}
            <span className={getRankColorClass(1900)}>1900</span>{" "}
            <span className={getRankColorClass(2100)}>2100</span>{" "}
            <span className={getRankColorClass(2400)}>2400</span>
          </p>
        </div>
        <ul className="space-y-1.5">
          {SAMPLE_UNSOLVED.map((problem) => {
            const verdict = getVerdictStyle(problem.verdict);
            return (
              <li
                key={problem.name}
                className="flex items-center gap-2 rounded-sm border border-border/80 bg-card px-2.5 py-1.5 text-xs sm:text-sm"
              >
                <span className="min-w-0 flex-1 truncate">{problem.name}</span>
                <span
                  className={cn(
                    "shrink-0 rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums",
                    getRankColorClass(problem.rating),
                  )}
                >
                  {problem.rating}
                </span>
                <span
                  title={problem.verdict}
                  className={cn(
                    "shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] font-semibold",
                    verdict.className,
                  )}
                >
                  {verdict.label}
                </span>
                <ExternalLinkIcon
                  aria-hidden="true"
                  className="size-3 shrink-0 text-muted-foreground/70"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
