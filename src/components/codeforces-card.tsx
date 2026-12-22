import {
  ChartColumnIcon,
  ExternalLinkIcon,
  TriangleAlertIcon,
} from "lucide-react";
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
    <div className="rounded-lg border bg-background px-3 py-2">
      <p className="text-lg font-semibold tabular-nums leading-tight">
        {value}
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

// Shows the numbers behind the advice, so the user can see what it is based on
export function CodeforcesCard(props: Props) {
  if ("error" in props) {
    return (
      <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
        <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
        <span>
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
    <div className="overflow-hidden rounded-xl border bg-card text-sm text-card-foreground">
      <div className="space-y-3 border-b bg-muted/40 p-4">
        <p className="flex items-center gap-2 font-medium">
          <ChartColumnIcon className="size-4 text-muted-foreground" />
          <a
            href={`https://codeforces.com/profile/${encodeURIComponent(props.handle)}`}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            {props.handle}
          </a>
        </p>
        <div className="grid grid-cols-3 gap-2">
          <Stat
            label="Submissions analysed"
            value={props.submissionsAnalysed}
          />
          <Stat
            label="Problems solved"
            value={`${props.problemsSolved}/${props.problemsAttempted}`}
          />
          <Stat label="Solve rate" value={`${solveRate}%`} />
        </div>
      </div>

      {props.weakestTopics.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-xs text-muted-foreground">
              <tr className="border-b">
                <th className="px-3 py-2 sm:px-4 font-medium">Topic</th>
                <th className="px-3 py-2 sm:px-4 font-medium">Solved</th>
                <th className="px-3 py-2 sm:px-4 text-right font-medium">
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
                      "border-b last:border-0",
                      weakest && "bg-amber-500/10",
                    )}
                  >
                    <td className="px-3 py-2 sm:px-4">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className={cn(weakest && "font-medium")}>
                          {t.tag}
                        </span>
                        {weakest && (
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                            Weakest
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-3 py-2 sm:px-4">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums">
                          {t.solved}/{t.attempted}
                        </span>
                        <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-muted sm:block">
                          <span
                            className="block h-full rounded-full bg-foreground/60"
                            style={{ width: `${share}%` }}
                          />
                        </span>
                      </div>
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2 sm:px-4 text-right tabular-nums",
                        weakest &&
                          "font-semibold text-amber-700 dark:text-amber-400",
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
        <div className="space-y-2 border-t p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Not solved yet
          </p>
          <ul className="space-y-1">
            {props.unsolved.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 rounded-md px-2 py-1 -mx-2 hover:bg-muted"
                >
                  <span className="min-w-0 flex-1 truncate group-hover:underline">
                    {p.name}
                  </span>
                  {p.rating && (
                    <span className="rounded border px-1.5 text-xs tabular-nums text-muted-foreground">
                      {p.rating}
                    </span>
                  )}
                  <span className="rounded bg-destructive/10 px-1.5 text-xs text-destructive">
                    {p.lastVerdict}
                  </span>
                  <ExternalLinkIcon className="size-3 shrink-0 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
