// Runs the coach on every problem in eval-problems.ts and scores the answers.
// Run:            npx tsx scripts/eval.ts
// Start again:    npx tsx scripts/eval.ts --force
// Results are saved to eval-results.json after every problem,
// so if it stops (for example at Gemini's limit), run it again and it continues.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { generateText } from "ai";
import { coachSettings } from "../src/lib/coach";
import { PROBLEMS } from "./eval-problems";

const RESULTS_FILE = "eval-results.json";
const PAUSE_SECONDS = 5; // between problems, to stay under the per-minute limit
const WAIT_ON_LIMIT_SECONDS = 60;
const MAX_TRIES = 10; // up to about 10 minutes of waiting per problem

// Words that mean "this technique". Checked as whole words, ignoring case.
const KEYWORDS: Record<string, string[]> = {
  disjoint_set_union: ["disjoint set", "disjoint-set", "dsu", "union-find", "union find"],
  segment_tree: ["segment tree"],
  fenwick: ["fenwick", "binary indexed tree"],
  "sparse-table": ["sparse table"],
  sqrt_decomposition: ["sqrt decomposition", "square root decomposition", "mo's algorithm", "mo's"],
  "breadth-first-search": ["bfs", "breadth-first", "breadth first", "0-1 bfs"],
  "depth-first-search": ["dfs", "depth-first", "depth first"],
  bellman_ford: ["bellman-ford", "bellman ford", "spfa"],
  "all-pair-shortest-path-floyd-warshall": ["floyd", "floyd-warshall"],
  mst_kruskal: ["kruskal", "minimum spanning tree", "mst"],
  "topological-sort": ["topological"],
  lca_binary_lifting: ["binary lifting", "lowest common ancestor", "lca"],
  "bridge-searching": ["bridge", "bridges"],
  "prefix-function": ["prefix function", "kmp", "knuth-morris-pratt"],
  "z-function": ["z-function", "z function", "z-algorithm", "z algorithm"],
  "string-hashing": ["hash", "hashing", "rolling hash", "polynomial hash"],
  "binary-exp": ["binary exponentiation", "fast exponentiation", "exponentiation by squaring", "matrix exponentiation", "fast power"],
  "sieve-of-eratosthenes": ["sieve"],
  binary_search: ["binary search"],
  dijkstra: ["dijkstra"],
  // added with the other 144 articles
  "search-for-connected-components": ["connected component", "connected components"],
  rmq: ["sparse table", "rmq", "range minimum"],
  "01_bfs": ["0-1 bfs", "01 bfs", "0/1 bfs"],
  "finding-cycle": ["dfs", "depth-first", "depth first"],
  "finding-negative-cycle-in-graph": ["bellman-ford", "bellman ford", "floyd", "negative cycle"],
  mst_kruskal_with_dsu: ["kruskal", "minimum spanning tree", "mst"],
  mst_prim: ["prim", "minimum spanning tree", "mst"],
  lca: ["lca", "lowest common ancestor"],
  lca_farachcoltonbender: ["lca", "lowest common ancestor", "farach"],
  lca_tarjan: ["lca", "lowest common ancestor", "tarjan"],
  "bridge-searching-online": ["bridge", "bridges"],
  "strong-orientation": ["bridge", "bridges", "strong orientation", "strongly connected"],
  "suffix-array": ["suffix array"],
  "suffix-automaton": ["suffix automaton"],
  "fibonacci-numbers": ["matrix exponentiation", "fast doubling", "binary exponentiation"],
  "phi-function": ["euler's theorem", "fermat", "totient", "phi"],
  "prime-sieve-linear": ["sieve", "linear sieve", "smallest prime factor"],
  factorization: ["smallest prime factor", "spf", "sieve"],
  dijkstra_sparse: ["dijkstra"],
  knapsack: ["knapsack", "dynamic programming", "dp"],
  maximum_average_segment: ["kadane", "prefix sum", "prefix sums"],
  edmonds_karp: ["edmonds-karp", "edmonds karp", "ford-fulkerson", "max flow", "maximum flow", "max-flow"],
  dinic: ["dinic", "max flow", "maximum flow", "max-flow"],
  "push-relabel": ["push-relabel", "push relabel", "max flow", "maximum flow", "max-flow"],
  "push-relabel-faster": ["push-relabel", "push relabel", "max flow", "maximum flow", "max-flow"],
  mpm: ["mpm", "max flow", "maximum flow", "max-flow"],
  "convex-hull": ["graham", "monotone chain", "andrew", "convex hull", "jarvis"],
  "sprague-grundy-nim": ["grundy", "nim", "sprague"],
  games_on_graphs: ["winning position", "losing position", "grundy"],
};

type Result = {
  id: number;
  covered: boolean; // do our articles cover this problem?
  fromArticles?: boolean; // what the coach said: are the hints based on an article?
  searches: string[]; // what the LLM searched for
  found: boolean; // did a search return a correct article?
  gaveHints: boolean;
  technique: boolean; // does Hint 2 name a correct technique?
  leak: boolean; // does Hint 1 name it?
  hint1?: string;
  hint2?: string;
  rewrites: number; // how many times Hint 1 was sent back for leaking
  finishReason: string; // why the reply ended (useful for empty replies)
  text?: string; // what it wrote when it did NOT give hints
  seconds: number;
};

// Does the text contain any keyword of the accepted articles, as a whole word?
function mentions(text: string, accept: string[]) {
  const clean = text.toLowerCase().replace(/[’`]/g, "'");
  return accept
    .flatMap((id) => KEYWORDS[id] ?? [])
    .some((word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(clean);
    });
}

async function runOne(problem: (typeof PROBLEMS)[number]): Promise<Result> {
  const start = Date.now();
  const response = await generateText({ ...coachSettings, prompt: problem.problem, maxRetries: 4 });
  const seconds = Math.round((Date.now() - start) / 100) / 10;

  // Look through every step for what the tools received and returned
  const searches: string[] = [];
  const urls: string[] = [];
  let hints: { hint1: string; hint2: string; fromArticles: boolean } | undefined;
  let hintCalls = 0;

  for (const step of response.steps) {
    for (const call of step.toolCalls) {
      if (call.toolName === "searchArticles") searches.push((call.input as { query: string }).query);
      if (call.toolName === "showHints") {
        hintCalls++;
        // The last call is the one the user sees (earlier ones were sent back)
        hints = call.input as { hint1: string; hint2: string; fromArticles: boolean };
      }
    }
    for (const result of step.toolResults) {
      if (result.toolName === "searchArticles") {
        for (const section of result.output as { url: string }[]) urls.push(section.url);
      }
    }
  }

  const accept = problem.accept;
  return {
    id: problem.id,
    covered: accept.length > 0,
    fromArticles: hints?.fromArticles,
    searches,
    found: urls.some((url) => accept.some((id) => url.endsWith(`/${id}.html`))),
    gaveHints: Boolean(hints),
    technique: hints ? mentions(hints.hint2, accept) : false,
    leak: hints ? mentions(hints.hint1, accept) : false,
    hint1: hints?.hint1,
    hint2: hints?.hint2,
    rewrites: Math.max(0, hintCalls - 1),
    finishReason: String(response.finishReason),
    text: hints ? undefined : response.text.slice(0, 600),
    seconds,
  };
}

// Run one problem. If we hit Gemini's limit, wait and try again.
async function runWithRetry(problem: (typeof PROBLEMS)[number]) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await runOne(problem);
    } catch (error) {
      const text = String(error);
      // Rate limits AND "Gemini is overloaded" are both worth waiting for
      const hitLimit =
        text.includes("quota") || text.includes("429") || text.includes("RESOURCE_EXHAUSTED") ||
        text.includes("high demand") || text.includes("503") || text.includes("overloaded");
      if (!hitLimit || attempt === MAX_TRIES) throw error;
      console.log(`  limit reached, waiting ${WAIT_ON_LIMIT_SECONDS}s...`);
      await sleep(WAIT_ON_LIMIT_SECONDS);
    }
  }
}

function sleep(seconds: number) {
  return new Promise((done) => setTimeout(done, seconds * 1000));
}

function percent(part: number, whole: number) {
  return whole ? `${part} of ${whole} (${Math.round((part / whole) * 100)}%)` : "none";
}

function printSummary(results: Result[]) {
  const covered = results.filter((r) => r.covered);
  const notCovered = results.filter((r) => !r.covered);
  const withHints = covered.filter((r) => r.gaveHints);
  const times = results.map((r) => r.seconds).sort((a, b) => a - b);

  console.log("\n===== RESULTS =====");
  console.log(`Problems run:                ${results.length} of ${PROBLEMS.length}`);
  console.log("\nProblems our articles cover:");
  console.log(`  Right article found:       ${percent(covered.filter((r) => r.found).length, covered.length)}`);
  console.log(`  Gave hints:                ${percent(withHints.length, covered.length)}`);
  console.log(`  Hint 2 right technique:    ${percent(covered.filter((r) => r.technique).length, covered.length)}`);
  console.log(`  Hint 1 gave it away:       ${percent(withHints.filter((r) => r.leak).length, withHints.length)}`);
  console.log(`  Needed a Hint 1 rewrite:   ${percent(results.filter((r) => (r.rewrites ?? 0) > 0).length, results.length)} (of all problems)`);
  console.log(`  Said "from articles":      ${percent(withHints.filter((r) => r.fromArticles).length, withHints.length)}`);
  console.log("\nProblems no article covers:");
  console.log(`  Gave hints:                ${percent(notCovered.filter((r) => r.gaveHints).length, notCovered.length)}`);
  console.log(`  Said "general knowledge":  ${percent(notCovered.filter((r) => r.gaveHints && r.fromArticles === false).length, notCovered.length)}`);
  console.log("\nTime per answer:");
  console.log(`  Median: ${times[Math.floor(times.length / 2)] ?? 0}s   Slowest: ${times.at(-1) ?? 0}s`);

  // List the failures, so you can read them and see why
  const failures = results.filter((r) =>
    r.covered
      ? !r.found || !r.technique || r.leak || r.fromArticles === false
      : !r.gaveHints || r.fromArticles !== false
  );
  if (failures.length) {
    console.log("\nTo check (details in eval-results.json):");
    for (const r of failures) {
      const why = r.covered
        ? [
            !r.found && "article not found",
            !r.technique && (r.gaveHints ? "wrong or no technique" : `gave no hints (ended: ${r.finishReason})`),
            r.leak && "Hint 1 leaked",
            r.fromArticles === false && 'said "general knowledge" but an article covers it',
          ]
        : [!r.gaveHints ? `gave no hints (ended: ${r.finishReason})` : 'claimed an article covers it'];
      console.log(`  #${r.id}: ${why.filter(Boolean).join(", ")}`);
    }
  }
}

async function main() {
  const force = process.argv.includes("--force");
  const saved: Record<number, Result> =
    !force && existsSync(RESULTS_FILE) ? JSON.parse(readFileSync(RESULTS_FILE, "utf8")) : {};

  for (const problem of PROBLEMS) {
    if (saved[problem.id]) continue; // already done in an earlier run

    const r = await runWithRetry(problem);
    saved[problem.id] = r;
    writeFileSync(RESULTS_FILE, JSON.stringify(saved, null, 2)); // save after every problem

    const marks = r.covered
      ? `${r.found ? "✓" : "✗"} article  ${r.technique ? "✓" : "✗"} technique  ${r.leak ? "✗ leaked" : "✓ no leak"}`
      : !r.gaveHints ? "✗ no hints" : r.fromArticles === false ? "✓ hints, said general knowledge" : "✗ claimed an article";
    console.log(`#${problem.id}  ${marks}  ${r.seconds}s`);

    await sleep(PAUSE_SECONDS);
  }

  printSummary(Object.values(saved));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
