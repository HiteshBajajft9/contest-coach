// Checks Hint 1 in code, because a rule in the prompt is only a request.

// Names of techniques and data structures that Hint 1 must not contain
const TECHNIQUE_WORDS = [
  "dsu", "disjoint set", "disjoint-set", "union-find", "union find",
  "segment tree", "fenwick", "binary indexed tree", "sparse table", "sqrt decomposition",
  "square root decomposition", "mo's algorithm", "lazy propagation",
  "bfs", "breadth-first", "breadth first", "dfs", "depth-first", "depth first",
  "dijkstra", "bellman-ford", "bellman ford", "spfa", "floyd", "floyd-warshall",
  "kruskal", "prim's", "minimum spanning tree", "mst", "topological",
  "lca", "lowest common ancestor", "binary lifting", "bridge-finding", "tarjan",
  "prefix function", "kmp", "knuth-morris-pratt", "z-function", "z function", "z-algorithm",
  "string hashing", "rolling hash", "polynomial hash", "suffix array", "suffix automaton",
  "trie", "aho-corasick", "manacher",
  "binary exponentiation", "matrix exponentiation", "fast exponentiation", "sieve",
  "fermat", "euler's theorem", "binary search", "ternary search", "two pointers",
  "sliding window", "monotonic stack", "dynamic programming", "dp", "digit dp",
  "knapsack", "kadane", "greedy", "backtracking", "convex hull", "graham",
  "monotone chain", "max flow", "maximum flow", "dinic", "edmonds-karp",
  "ford-fulkerson", "grundy", "sprague", "nim",
];

function normalise(text: string) {
  return text.toLowerCase().replace(/[’`]/g, "'");
}

function contains(text: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(text);
}

// Returns the words in Hint 1 that give the technique away, or [] if it's clean.
// Words the user already wrote are allowed ("My BFS gives wrong answers" → Hint 1 may say BFS).
export function findLeaks(hint1: string, technique: string, userMessage: string): string[] {
  const hint = normalise(hint1);
  const user = normalise(userMessage);

  // The technique's own name, without filler words like "algorithm"
  const name = normalise(technique)
    .replace(/\b(algorithm|the|with|using|data structure)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = [...TECHNIQUE_WORDS, ...(name.length >= 3 ? [name] : [])];
  return [...new Set(words)].filter((w) => contains(hint, w) && !contains(user, w));
}
