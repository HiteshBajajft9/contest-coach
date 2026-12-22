import { ChartColumnIcon, ExternalLinkIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
  weakest?: boolean;
};

const SAMPLE_TOPICS: TopicRow[] = [
  {
    tag: "dp",
    solved: 5,
    attempted: 11,
    wrongPerProblem: "3.4",
    weakest: true,
  },
  {
    tag: "graphs",
    solved: 4,
    attempted: 7,
    wrongPerProblem: "2.1",
  },
  {
    tag: "binary search",
    solved: 8,
    attempted: 10,
    wrongPerProblem: "1.3",
  },
  {
    tag: "greedy",
    solved: 12,
    attempted: 13,
    wrongPerProblem: "0.7",
  },
];

const SAMPLE_UNSOLVED = [
  {
    name: "Example: Weighted Tree Paths",
    rating: 1600,
    verdict: "WA",
  },
  {
    name: "Example: Prefix Partition Count",
    rating: 1500,
    verdict: "TLE",
  },
];

export function CodeforcesPreview() {
  return (
    <Card
      size="sm"
      className="gap-0 border bg-card py-0 shadow-sm ring-1 ring-border"
    >
      {/* Header matching CodeforcesCard */}
      <div className="space-y-3 border-b bg-muted/40 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-medium">
            <ChartColumnIcon className="size-4 text-muted-foreground" />
            <span>sample_handle</span>
          </p>
          <Badge variant="outline" className="text-[10px]">
            Example output
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border bg-background px-2.5 py-2 sm:px-3">
            <p className="font-mono text-base font-semibold leading-tight tabular-nums sm:text-lg">
              142
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:text-xs">
              Submissions
            </p>
          </div>
          <div className="rounded-lg border bg-background px-2.5 py-2 sm:px-3">
            <p className="font-mono text-base font-semibold leading-tight tabular-nums sm:text-lg">
              29/41
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:text-xs">
              Solved
            </p>
          </div>
          <div className="rounded-lg border bg-background px-2.5 py-2 sm:px-3">
            <p className="font-mono text-base font-semibold leading-tight tabular-nums sm:text-lg">
              71%
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:text-xs">
              Solve rate
            </p>
          </div>
        </div>
      </div>

      {/* Weakest topics table */}
      <Table>
        <TableHeader className="text-xs text-muted-foreground">
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-3 font-medium text-muted-foreground sm:px-4">
              Topic
            </TableHead>
            <TableHead className="px-3 font-medium text-muted-foreground sm:px-4">
              Solved
            </TableHead>
            <TableHead className="px-3 text-right font-medium text-muted-foreground sm:px-4">
              Wrong tries<span className="max-sm:hidden"> / problem</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SAMPLE_TOPICS.map((topic) => {
            const share = Math.round((topic.solved / topic.attempted) * 100);
            return (
              <TableRow
                key={topic.tag}
                className={cn(
                  topic.weakest
                    ? "bg-amber-500/10 hover:bg-amber-500/15"
                    : "hover:bg-muted/40",
                )}
              >
                <TableCell className="px-3 py-2.5 sm:px-4">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className={cn(topic.weakest && "font-medium")}>
                      {topic.tag}
                    </span>
                    {topic.weakest && (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                        Weakest
                      </span>
                    )}
                  </span>
                </TableCell>
                <TableCell className="px-3 py-2.5 sm:px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs tabular-nums sm:text-sm">
                      {topic.solved}/{topic.attempted}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-muted sm:block"
                    >
                      <span
                        className={cn(
                          "block h-full rounded-full",
                          topic.weakest
                            ? "bg-amber-500/80"
                            : "bg-foreground/50",
                        )}
                        style={{ width: `${share}%` }}
                      />
                    </span>
                  </div>
                </TableCell>
                <TableCell
                  className={cn(
                    "px-3 py-2.5 text-right font-mono tabular-nums sm:px-4",
                    topic.weakest &&
                      "font-semibold text-amber-700 dark:text-amber-400",
                  )}
                >
                  {topic.wrongPerProblem}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Unsolved problems mock */}
      <div className="space-y-2 border-t p-4">
        <p className="text-xs font-medium text-muted-foreground">
          Not solved yet
        </p>
        <ul className="space-y-1.5">
          {SAMPLE_UNSOLVED.map((problem) => (
            <li
              key={problem.name}
              className="flex items-center gap-2 rounded-md bg-muted/30 px-2.5 py-1.5 text-xs sm:text-sm"
            >
              <span className="min-w-0 flex-1 truncate">{problem.name}</span>
              <span className="shrink-0 rounded border bg-background px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                {problem.rating}
              </span>
              <span className="shrink-0 rounded bg-destructive/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-destructive">
                {problem.verdict}
              </span>
              <ExternalLinkIcon
                aria-hidden="true"
                className="size-3 shrink-0 text-muted-foreground/70"
              />
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
