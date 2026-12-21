// Reads a user's submissions from the public Codeforces API
// and turns them into a short summary the LLM can reason about.
// API docs: https://codeforces.com/apiHelp

type Problem = {
  contestId?: number;
  index: string;
  name: string;
  rating?: number;
  tags: string[];
};

type Submission = {
  creationTimeSeconds: number;
  problem: Problem;
  verdict?: string; // missing while the submission is still being judged
};

// 1. Fetch the newest submissions (newest first)
export async function fetchSubmissions(handle: string, count = 400): Promise<Submission[]> {
  const url = `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=${count}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) }); // give up after 10 s

  // Codeforces answers { status: "OK", result: [...] } or { status: "FAILED", comment: "..." }
  const data = await res.json().catch(() => null);
  if (!data) throw new Error("Codeforces is not responding. Try again later.");
  if (data.status !== "OK") throw new Error(data.comment ?? "Codeforces returned an error.");

  return data.result;
}

// 2. Turn raw submissions into numbers per topic
export function analyzeSubmissions(submissions: Submission[]) {
  // One entry per problem
  const problems = new Map<
    string,
    { problem: Problem; solved: boolean; wrong: number; lastVerdict: string }
  >();
  const verdicts: Record<string, number> = {};

  for (const s of submissions) {
    if (!s.verdict || s.verdict === "TESTING") continue; // not judged yet
    verdicts[s.verdict] = (verdicts[s.verdict] ?? 0) + 1;

    const key = `${s.problem.contestId}-${s.problem.index}`;
    // Submissions come newest first, so the first one we see is the latest verdict
    const entry = problems.get(key) ?? {
      problem: s.problem,
      solved: false,
      wrong: 0,
      lastVerdict: s.verdict,
    };

    if (s.verdict === "OK") entry.solved = true;
    // A compilation error says nothing about the topic, so don't count it
    else if (s.verdict !== "COMPILATION_ERROR") entry.wrong++;

    problems.set(key, entry);
  }

  // Per topic: how many problems tried and solved, and how many wrong submissions
  const tags = new Map<string, { attempted: number; solved: number; wrong: number }>();
  for (const { problem, solved, wrong } of problems.values()) {
    for (const tag of problem.tags) {
      const t = tags.get(tag) ?? { attempted: 0, solved: 0, wrong: 0 };
      t.attempted++;
      if (solved) t.solved++;
      t.wrong += wrong;
      tags.set(tag, t);
    }
  }

  // Weakest = most wrong submissions per problem. Ignore topics tried fewer than 3 times.
  const weakestTopics = [...tags.entries()]
    .filter(([, t]) => t.attempted >= 3)
    .map(([tag, t]) => ({
      tag,
      attempted: t.attempted,
      solved: t.solved,
      wrongPerProblem: Math.round((t.wrong / t.attempted) * 10) / 10,
    }))
    .sort((a, b) => b.wrongPerProblem - a.wrongPerProblem)
    .slice(0, 5);

  // Problems tried but never solved, newest first
  const unsolved = [...problems.values()]
    .filter((p) => !p.solved)
    .slice(0, 5)
    .map(({ problem, lastVerdict }) => ({
      name: problem.name,
      rating: problem.rating,
      tags: problem.tags,
      lastVerdict,
      url: problemUrl(problem),
    }));

  // Typical difficulty the user solves (the middle value of solved ratings)
  const ratings = [...problems.values()]
    .filter((p) => p.solved && p.problem.rating)
    .map((p) => p.problem.rating as number)
    .sort((a, b) => a - b);
  const typicalSolvedRating = ratings.length ? ratings[Math.floor(ratings.length / 2)] : null;

  return {
    submissionsAnalysed: submissions.length,
    problemsAttempted: problems.size,
    problemsSolved: [...problems.values()].filter((p) => p.solved).length,
    typicalSolvedRating,
    verdicts,
    weakestTopics,
    unsolved,
  };
}

function problemUrl(p: Problem) {
  // Gym contests have ids of 100000 and above, and a different URL
  const type = (p.contestId ?? 0) >= 100000 ? "gym" : "contest";
  return `https://codeforces.com/${type}/${p.contestId}/problem/${p.index}`;
}
