import {
  ChartColumnIcon,
  ExternalLinkIcon,
  TriangleAlertIcon,
} from "lucide-react";
import {
  getRankColorClass,
  getVerdictStyle,
} from "@/components/notebook/codeforces-style";
import {
  HandDrawnProgressBar,
  RedPenCircle,
} from "@/components/notebook/sketch-diagrams";
import { cn } from "@/lib/utils";

type Topic = {
  tag: string;
  attempted: number;
  solved: number;
  wrongPerProblem: number;
};
type Unsolved = {
  name: string;
  rating?: number;
  lastVerdict: string;
  url: string;
};

type Props =
  | { handle: string; error: string }
  | {
      handle: string;
      submissionsAnalysed: number;
      problemsSolved: number;
      problemsAttempted: number;
      weakestTopics: Topic[];
      unsolved: Unsolved[];
    };

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-sm border border-border bg-background px-3 py-2">
      <p className="font-mono text-base leading-tight font-semibold tabular-nums sm:text-lg">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

// Shows the numbers behind the advice, so the user can see what it is based on
export function CodeforcesCard(props: Props) {
  if ("error" in props) {
    return (
      <div className="paper-shadow flex items-start gap-2 rounded-sm border border-verdict-wa/45 bg-verdict-wa-bg px-3.5 py-2.5 text-sm text-verdict-wa">
        <TriangleAlertIcon
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0"
        />
        <span className="font-mono text-xs sm:text-sm">
          Codeforces ({props.handle}): {props.error}
        </span>
      </div>
    );
  }

  const solveRate =
    props.problemsAttempted > 0
      ? Math.round((props.problemsSolved / props.problemsAttempted) * 100)
      : 0;

  return (
    <div className="paper-shadow overflow-hidden rounded-sm border border-border bg-card text-sm text-card-foreground">
      <div className="space-y-3 border-b border-border bg-muted/45 p-4">
        <div className="space-y-0.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
            Contest Standings · Summary
          </p>
          <p className="flex items-center gap-2 font-mono font-semibold">
            <ChartColumnIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-ink-soft"
            />
            <a
              href={`https://codeforces.com/profile/${encodeURIComponent(props.handle)}`}
              target="_blank"
              rel="noreferrer"
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {props.handle}
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 sm:col-span-6">
            <Stat
              label="Submissions analysed"
              value={props.submissionsAnalysed}
            />
            <Stat
              label="Problems solved"
              value={`${props.problemsSolved}/${props.problemsAttempted}`}
            />
          </div>
          <div className="flex flex-col justify-between gap-1.5 rounded-sm border border-border bg-background px-3 py-2 sm:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                Solve rate
              </span>
              <span className="font-mono text-base leading-tight font-semibold tabular-nums text-verdict-ok sm:text-lg">
                {solveRate}%
              </span>
            </div>
            <HandDrawnProgressBar value={solveRate} />
          </div>
        </div>
      </div>

      {props.weakestTopics.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs tabular-nums">
            <thead className="border-b border-border bg-muted/30 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <tr>
                <th className="px-3 py-2.5 font-semibold sm:px-4">#</th>
                <th className="px-3 py-2.5 font-semibold sm:px-4">Topic</th>
                <th className="px-3 py-2.5 text-right font-semibold sm:px-4">
                  Solved
                </th>
                <th className="px-3 py-2.5 text-right font-semibold sm:px-4">
                  Wrong tries<span className="max-sm:hidden"> / problem</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {props.weakestTopics.map((t, i) => {
                // Topics come sorted by wrong tries, so the first one is the weakest
                const weakest = i === 0;
                const share =
                  t.attempted > 0 ? (t.solved / t.attempted) * 100 : 0;
                return (
                  <tr
                    key={t.tag}
                    className={cn(
                      "border-b border-border/80 last:border-0",
                      weakest && "bg-verdict-wa-bg/45",
                    )}
                  >
                    <td className="px-3 py-3 text-muted-foreground sm:px-4">
                      {i + 1}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <span className="flex flex-wrap items-center gap-2.5">
                        {weakest ? (
                          <span className="relative inline-flex items-center font-sans text-xs font-semibold text-foreground sm:text-sm">
                            <RedPenCircle className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] text-red-pen" />
                            <span className="relative">{t.tag}</span>
                          </span>
                        ) : (
                          <span className="font-sans text-xs font-medium text-foreground sm:text-sm">
                            {t.tag}
                          </span>
                        )}
                        {weakest && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="rounded-sm border border-verdict-wa/45 bg-verdict-wa-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-verdict-wa">
                              Weakest
                            </span>
                            <span
                              aria-hidden="true"
                              className="font-hand text-[1.1rem] leading-none font-medium text-red-pen-ink"
                            >
                              work on this →
                            </span>
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      <div className="flex items-center justify-end gap-2">
                        <span className="tabular-nums text-foreground">
                          {t.solved}/{t.attempted}
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden h-1.5 w-14 overflow-hidden rounded-sm border border-border/70 bg-muted sm:block"
                        >
                          <span
                            className={cn(
                              "block h-full",
                              weakest ? "bg-red-pen" : "bg-verdict-ok",
                            )}
                            style={{ width: `${share}%` }}
                          />
                        </span>
                      </div>
                    </td>
                    <td
                      className={cn(
                        "px-3 py-3 text-right font-semibold tabular-nums sm:px-4",
                        weakest ? "text-verdict-wa" : "text-foreground",
                      )}
                    >
                      {t.wrongPerProblem}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {props.unsolved.length > 0 && (
        <div className="space-y-2 border-t border-dashed border-border bg-background/40 p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Not solved yet
          </p>
          <ul className="space-y-1.5">
            {props.unsolved.map((p) => {
              const verdict = getVerdictStyle(p.lastVerdict);
              return (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 rounded-sm border border-border/80 bg-card px-2.5 py-1.5 text-xs transition-colors hover:border-foreground/40 hover:bg-accent/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                  >
                    <span className="min-w-0 flex-1 truncate group-hover:underline">
                      {p.name}
                    </span>
                    {p.rating && (
                      <span
                        className={cn(
                          "shrink-0 rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums",
                          getRankColorClass(p.rating),
                        )}
                      >
                        {p.rating}
                      </span>
                    )}
                    <span
                      title={p.lastVerdict}
                      className={cn(
                        "shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] font-semibold",
                        verdict.className,
                      )}
                    >
                      {verdict.label}
                    </span>
                    <ExternalLinkIcon
                      aria-hidden="true"
                      className="size-3 shrink-0 text-muted-foreground"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
