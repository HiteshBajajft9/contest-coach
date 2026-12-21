type Topic = { tag: string; attempted: number; solved: number; wrongPerProblem: number };
type Unsolved = { name: string; rating?: number; lastVerdict: string; url: string };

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

// Shows the numbers behind the advice, so the user can see what it is based on
export function CodeforcesCard(props: Props) {
  if ("error" in props) {
    return (
      <p className="my-2 text-sm text-red-600">
        Codeforces ({props.handle}): {props.error}
      </p>
    );
  }

  return (
    <div className="my-3 space-y-3 rounded-lg border p-4 text-sm">
      <p>
        <span className="font-semibold">{props.handle}</span>: last {props.submissionsAnalysed}{" "}
        submissions, {props.problemsSolved} of {props.problemsAttempted} problems solved
      </p>

      {props.weakestTopics.length > 0 && (
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Solved</th>
              <th>Wrong tries per problem</th>
            </tr>
          </thead>
          <tbody>
            {props.weakestTopics.map((t) => (
              <tr key={t.tag}>
                <td>{t.tag}</td>
                <td>
                  {t.solved} / {t.attempted}
                </td>
                <td>{t.wrongPerProblem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {props.unsolved.length > 0 && (
        <div>
          <p className="font-semibold">Not solved yet:</p>
          {props.unsolved.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="block underline">
              {p.name}
              {p.rating ? ` (${p.rating})` : ""}: {p.lastVerdict}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
